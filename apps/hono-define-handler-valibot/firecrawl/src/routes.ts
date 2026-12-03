import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AuditMetadataSchema = v.pipe(
  v.strictObject({
    username: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(1024)),
      v.description('The username associated with the request.'),
    ),
  }),
  v.description(
    'User attribution included with SIEM logging events when SIEM Logging is enabled for the organization.',
  ),
)

export type AuditMetadata = v.InferOutput<typeof AuditMetadataSchema>

export const AgentTraceAgentSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    role: v.picklist(['orchestrator', 'subagent', 'system']),
    name: v.string(),
    parentId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('ID of the parent agent (present on subagents).'),
      ),
    ),
  }),
  v.description('Identity of the agent that emitted the event.'),
)

export type AgentTraceAgent = v.InferOutput<typeof AgentTraceAgentSchema>

export const AgentTraceErrorSchema = v.pipe(
  v.object({
    code: v.picklist([
      'cancelled',
      'credit_limit_reached',
      'parent_finished',
      'refused',
      'internal',
    ]),
    source: v.picklist(['agent', 'tool', 'billing', 'system']),
    retryable: v.boolean(),
    message: v.string(),
  }),
  v.description('Structured error attached to terminal and error events.'),
)

export type AgentTraceError = v.InferOutput<typeof AgentTraceErrorSchema>

export const AgentTraceArtifactSchema = v.pipe(
  v.object({
    kind: v.picklist(['json', 'markdown', 'html', 'screenshot', 'text']),
    artifactId: v.string(),
    path: v.optional(
      v.pipe(
        v.string(),
        v.description('Workspace path of the artifact, e.g. /workspace/data.json.'),
      ),
    ),
    snapshotId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        "Pass to GET /agent/{jobId}/snapshots/{snapshotId} to fetch this snapshot's content.",
      ),
    ),
    change: v.picklist(['init', 'partial', 'append', 'modify', 'update']),
    changedFields: v.optional(v.array(v.string())),
    itemCount: v.optional(v.pipe(v.number(), v.integer())),
    sourceToolCallId: v.optional(
      v.pipe(
        v.string(),
        v.description('The tool call that produced this change, when applicable.'),
      ),
    ),
  }),
  v.description('Descriptor for a change to an output artifact.'),
)

export type AgentTraceArtifact = v.InferOutput<typeof AgentTraceArtifactSchema>

export const AgentTraceEventSchema = v.pipe(
  v.variant('type', [
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(v.literal('run.started'), v.description('Emitted when the run starts.')),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(
        v.literal('run.cancel_requested'),
        v.description('Emitted when cancellation is requested (via DELETE /agent/{jobId}).'),
      ),
      reason: v.literal('user'),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(v.literal('run.finished'), v.description('Terminal event for the run.')),
      outcome: v.picklist(['succeeded', 'failed', 'cancelled', 'refused', 'credit_limit_reached']),
      error: v.pipe(
        v.nullable(AgentTraceErrorSchema),
        v.description('Null when outcome is succeeded; otherwise the structured error.'),
      ),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(
        v.literal('agent.started'),
        v.description('Emitted when an agent (orchestrator or subagent) starts.'),
      ),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(v.literal('agent.finished'), v.description('Emitted when an agent finishes.')),
      outcome: v.picklist(['succeeded', 'failed', 'cancelled', 'refused']),
      durationMs: v.pipe(v.number(), v.integer()),
      error: v.pipe(
        v.nullable(AgentTraceErrorSchema),
        v.description('Null when outcome is succeeded; otherwise the structured error.'),
      ),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(
        v.literal('browser.session.started'),
        v.description('Emitted when a browser session starts.'),
      ),
      sessionId: v.string(),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(
        v.literal('browser.session.finished'),
        v.description('Emitted when a browser session finishes.'),
      ),
      sessionId: v.string(),
      durationMs: v.pipe(v.number(), v.integer()),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(
        v.literal('progress.reported'),
        v.description('Emitted when the orchestrator reports progress.'),
      ),
      phase: v.picklist(['planning', 'working', 'finalizing']),
      message: v.string(),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(
        v.literal('reasoning.summary'),
        v.description("A summary of the agent's reasoning."),
      ),
      text: v.string(),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(
        v.literal('tool_call.started'),
        v.description('Emitted when a tool call starts.'),
      ),
      toolCallId: v.string(),
      toolName: v.string(),
      parameters: v.pipe(v.any(), v.description('The input passed to the tool (arbitrary JSON).')),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(
        v.literal('tool_call.finished'),
        v.description('Emitted when a tool call finishes.'),
      ),
      toolCallId: v.string(),
      toolName: v.string(),
      result: v.pipe(v.any(), v.description('The result returned by the tool (arbitrary JSON).')),
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(
        v.literal('artifact.updated'),
        v.description('Emitted when an output artifact changes.'),
      ),
      artifact: AgentTraceArtifactSchema,
    }),
    v.object({
      schemaVersion: v.literal(1),
      eventId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Unique ID of this event.'),
      ),
      runId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The agent job ID this event belongs to.'),
      ),
      occurredAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      producerSequence: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Monotonic sequence number from the emitting agent; order events by it.'),
      ),
      agent: AgentTraceAgentSchema,
      type: v.pipe(
        v.literal('error.occurred'),
        v.description('Emitted when a non-fatal error occurs during the run.'),
      ),
      error: AgentTraceErrorSchema,
    }),
  ]),
  v.description(
    'A canonical execution event from an agent run. Every event carries the envelope fields schemaVersion, eventId, runId, occurredAt, producerSequence and agent; the type field discriminates the variant. usage.recorded events are internal and never exposed, and agent.started events omit the model field.',
  ),
)

export type AgentTraceEvent = v.InferOutput<typeof AgentTraceEventSchema>

export const SuccessResponseSchema = v.partial(
  v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
)

export type SuccessResponse = v.InferOutput<typeof SuccessResponseSchema>

export const MonitorScheduleSchema = v.pipe(
  v.object({
    cron: v.optional(
      v.pipe(
        v.string(),
        v.description('Five-field cron expression. Minimum interval is 5 minutes.'),
        v.metadata({ examples: ['*/30 * * * *'] }),
      ),
    ),
    text: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Natural language schedule. Supported examples include `every 30 minutes`, `every 15 minutes starting at :07`, `hourly`, `every 2 hours`, `daily`, `daily at 9:00`, `daily at 9am`, `daily at 5:30 PM`, and `weekly`.',
        ),
        v.metadata({ examples: ['every 30 minutes'] }),
      ),
    ),
    timezone: v.pipe(
      v.optional(v.string(), 'UTC'),
      v.description('IANA timezone for the schedule.'),
      v.metadata({ examples: ['UTC'] }),
    ),
  }),
  v.description('Schedule for monitor checks. Provide either `cron` or `text`.'),
)

export type MonitorSchedule = v.InferOutput<typeof MonitorScheduleSchema>

export const MonitorWebhookSchema = v.pipe(
  v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to send monitor webhooks to.')),
    headers: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Headers to send to the webhook URL.'),
      ),
    ),
    metadata: v.optional(
      v.pipe(v.any(), v.description('Custom metadata included in webhook payloads.')),
    ),
    events: v.optional(
      v.pipe(
        v.array(v.picklist(['monitor.page', 'monitor.check.completed'])),
        v.description('Monitor webhook events to receive. Defaults to all monitor events.'),
      ),
    ),
  }),
  v.description('Webhook destination for monitor page and check completion events.'),
)

export type MonitorWebhook = v.InferOutput<typeof MonitorWebhookSchema>

export const MonitorNotificationSchema = v.partial(
  v.object({
    email: v.object({
      enabled: v.optional(v.boolean(), false),
      recipients: v.optional(v.pipe(v.array(v.pipe(v.string(), v.email())), v.maxLength(25))),
      includeDiffs: v.pipe(
        v.optional(v.boolean(), false),
        v.description('Include changed page details in email summaries.'),
      ),
    }),
  }),
)

export type MonitorNotification = v.InferOutput<typeof MonitorNotificationSchema>

export const FormatsSchema = v.pipe(
  v.array(
    v.union([
      v.object({ type: v.literal('markdown') }),
      v.object({ type: v.literal('summary') }),
      v.object({ type: v.literal('html') }),
      v.object({ type: v.literal('rawHtml') }),
      v.object({ type: v.literal('rawBase64') }),
      v.object({ type: v.literal('links') }),
      v.object({ type: v.literal('images') }),
      v.pipe(
        v.object({
          type: v.literal('attributes'),
          selectors: v.pipe(
            v.array(
              v.strictObject({
                selector: v.pipe(v.string(), v.description('CSS selector to find elements.')),
                attribute: v.pipe(
                  v.string(),
                  v.description(
                    'Attribute name to extract (for example `data-vehicle-name` or `id`).',
                  ),
                ),
              }),
            ),
            v.description('The elements and attributes to extract.'),
          ),
        }),
        v.description(
          'Extract attribute values from the elements that match CSS selectors. Returns the values in the response `attributes` field.',
        ),
      ),
      v.object({
        type: v.literal('screenshot'),
        fullPage: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
          ),
        ),
        quality: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
            ),
          ),
        ),
        viewport: v.optional(
          v.object({
            width: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The width of the viewport in pixels'),
            ),
            height: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The height of the viewport in pixels'),
            ),
          }),
        ),
      }),
      v.object({
        type: v.literal('json'),
        schema: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
            ),
          ),
        ),
        prompt: v.optional(
          v.pipe(v.string(), v.description('The prompt to use for the JSON output')),
        ),
        checkPromptInjection: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Deprecated: use the top-level `checkPromptInjection` scrape option, which this value is merged into. Defaults to false.',
          ),
          v.metadata({ deprecated: true }),
        ),
      }),
      v.object({
        type: v.literal('changeTracking'),
        modes: v.optional(
          v.pipe(
            v.array(v.picklist(['git-diff', 'json'])),
            v.description(
              "The mode to use for change tracking. 'git-diff' provides a detailed diff, and 'json' compares extracted JSON data.",
            ),
          ),
        ),
        schema: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              "Schema for JSON extraction when using 'json' mode. Defines the structure of data to extract and compare. Must conform to [JSON Schema](https://json-schema.org/).",
            ),
          ),
        ),
        prompt: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "Prompt to use for change tracking when using 'json' mode. If not provided, the default prompt will be used.",
            ),
          ),
        ),
        tag: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'Tag to use for change tracking. Tags can separate change tracking history into separate "branches", where change tracking with a specific tagwill only compare to scrapes made in the same tag. If not provided, the default tag (null) will be used.',
          ),
        ),
      }),
      v.object({ type: v.literal('branding') }),
      v.object({ type: v.literal('product') }),
      v.object({ type: v.literal('menu') }),
      v.pipe(
        v.object({ type: v.literal('audio') }),
        v.description(
          'Extract audio (MP3) from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
        ),
      ),
      v.pipe(
        v.object({ type: v.literal('video') }),
        v.description(
          'Extract best-quality video from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
        ),
      ),
      v.pipe(
        v.object({
          type: v.literal('question'),
          question: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description('The question to answer about the page. Maximum 10,000 characters.'),
          ),
        }),
        v.description(
          'Ask a natural-language question about the page. Returns the answer in the response `answer` field.',
        ),
      ),
      v.pipe(
        v.object({
          type: v.literal('highlights'),
          query: v.pipe(
            v.pipe(v.string(), v.maxCodePoints(10000)),
            v.description(
              'The text-selection query to run against the page. Maximum 10,000 characters.',
            ),
          ),
        }),
        v.description(
          'Find relevant source text from the page. Returns the selected text in the response `highlights` field.',
        ),
      ),
    ]),
  ),
  v.description(
    "Output formats to include in the response. You can specify one or more formats, either as strings (e.g., `'markdown'`) or as objects with additional options (e.g., `{ type: 'json', schema: {...} }`). Some formats require specific options to be set. Example: `['markdown', { type: 'json', schema: {...} }]`.",
  ),
)

export type Formats = v.InferOutput<typeof FormatsSchema>

export const RedactPIIEntitySchema = v.pipe(
  v.picklist(['PERSON', 'EMAIL', 'PHONE', 'LOCATION', 'FINANCIAL', 'SECRET']),
  v.description('Public PII entity buckets supported by Firecrawl redaction.'),
)

export type RedactPIIEntity = v.InferOutput<typeof RedactPIIEntitySchema>

export const RedactPIIOptionsSchema = v.pipe(
  v.strictObject({
    mode: v.pipe(
      v.optional(v.picklist(['accurate', 'aggressive', 'fast']), 'accurate'),
      v.description(
        'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
      ),
    ),
    entities: v.optional(
      v.pipe(
        v.array(RedactPIIEntitySchema),
        v.description(
          'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
        ),
      ),
    ),
    replaceStyle: v.pipe(
      v.optional(v.picklist(['tag', 'mask', 'remove']), 'tag'),
      v.description(
        '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
      ),
    ),
  }),
  v.description('Tuning options for PII redaction.'),
)

export type RedactPIIOptions = v.InferOutput<typeof RedactPIIOptionsSchema>

export const ThreatProtectionOverrideSchema = v.pipe(
  v.partial(
    v.object({
      mode: v.pipe(
        v.picklist(['off', 'normal']),
        v.description(
          'URL scanning mode for this request. `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
        ),
      ),
      riskScoreThreshold: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Normalized risk score (0–100) at or above which a classifier verdict blocks the URL. Lower is stricter.',
        ),
        v.metadata({ examples: [75] }),
      ),
      blacklist: v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(1000)),
        v.description(
          'Domains to always block, as plain domains (`example.com`) or wildcard globs (`*.example.com`). No protocol, path, or port.',
        ),
      ),
      whitelist: v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(1000)),
        v.description(
          'Domains to always allow, as plain domains or wildcard globs. Wins over every other rule.',
        ),
      ),
      blockedTlds: v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(1000)),
        v.description(
          'Top-level domains to block outright, lowercase without the leading dot (e.g. `zip`).',
        ),
      ),
      failurePolicy: v.pipe(
        v.picklist(['open', 'closed']),
        v.description(
          "What to do when the classifier can't be reached: `closed` blocks the request, `open` allows it.",
        ),
      ),
    }),
  ),
  v.description(
    "Per-request [Threat Protection](https://docs.firecrawl.dev/features/threat-protection) override. Fields you provide replace the corresponding fields of your organization's policy for this request only; omitted fields keep their organization-level values. Requires Threat Protection to be enabled for your team (enterprise feature) — otherwise the request is rejected with a 403. If your organization has disabled request overrides, any request that includes this object is rejected with a 403. If Threat Protection is enforced for your team, `mode` may not be set to `off`.",
  ),
)

export type ThreatProtectionOverride = v.InferOutput<typeof ThreatProtectionOverrideSchema>

export const ScrapeOptionsSchema = v.object({
  formats: v.optional(FormatsSchema),
  onlyMainContent: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'Only return the main content of the page excluding headers, navs, footers, etc. This is a deterministic HTML-level filter applied before markdown is generated; no LLM is involved.',
    ),
  ),
  onlyCleanContent: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "Beta. Run an additional LLM-based pass over the generated markdown to remove residual boilerplate that `onlyMainContent` can miss (cookie banners, ad blocks, social share widgets, breadcrumbs, newsletter signups, comment sections, related-article lists). Headings, lists, tables, code blocks, image references, and inline links are preserved. Can be combined with `onlyMainContent` (the most common setup) or used on its own. Skipped with a warning when the markdown exceeds the cleaning model's output token limit (the original markdown is preserved). Not supported on zero-data-retention requests.",
    ),
  ),
  includeTags: v.optional(
    v.pipe(v.array(v.string()), v.description('Tags to include in the output.')),
  ),
  excludeTags: v.optional(
    v.pipe(v.array(v.string()), v.description('Tags to exclude from the output.')),
  ),
  maxAge: v.pipe(
    v.optional(v.pipe(v.number(), v.integer()), 172800000),
    v.description(
      'Returns a cached version of the page if it is younger than this age in milliseconds. If a cached version of the page is older than this value, the page will be scraped. If you do not need extremely fresh data, enabling this can speed up your scrapes by 500%. Defaults to 2 days.',
    ),
  ),
  minAge: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'When set, the request only checks the cache and never triggers a fresh scrape. The value is in milliseconds and specifies the minimum age the cached data must be. If matching cached data exists, it is returned instantly. If no cached data is found, a 404 with error code SCRAPE_NO_CACHED_DATA is returned. Set to 1 to accept any cached data regardless of age.',
      ),
    ),
  ),
  headers: v.optional(
    v.pipe(
      v.object({}),
      v.description(
        'Headers to send with the request. Can be used to send cookies, user-agent, etc.',
      ),
    ),
  ),
  waitFor: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.maxValue(60000)), 0),
    v.description(
      "Specify a delay in milliseconds before fetching the content, allowing the page sufficient time to load. This waiting time is in addition to Firecrawl's smart wait feature.",
    ),
  ),
  mobile: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Set to true if you want to emulate scraping from a mobile device. Useful for testing responsive pages and taking mobile screenshots.',
    ),
  ),
  skipTlsVerification: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Skip TLS certificate verification when making requests.'),
  ),
  timeout: v.pipe(
    v.optional(v.pipe(v.number(), v.integer(), v.minValue(1000), v.maxValue(300000)), 60000),
    v.description(
      'Timeout in milliseconds for the request. Minimum is 1000 (1 second). Default is 60000 (60 seconds). Maximum is 300000 (300 seconds).',
    ),
  ),
  parsers: v.pipe(
    v.optional(
      v.array(
        v.union([
          v.pipe(
            v.picklist(['pdf', 'image']),
            v.description(
              'Shorthand for a parser object with default options. `"pdf"` is the same as `{ "type": "pdf" }`.',
            ),
          ),
          v.strictObject({
            type: v.literal('pdf'),
            mode: v.pipe(
              v.optional(v.picklist(['fast', 'auto', 'ocr']), 'auto'),
              v.description(
                'PDF parsing mode. "fast": text-based extraction only (embedded text, fastest). "auto" (default): attempts fast extraction first, falls back to OCR if needed. "ocr": forces OCR parsing on every page.',
              ),
            ),
            maxPages: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
                v.description(
                  'Maximum number of pages to parse from the PDF. Must be a positive integer up to 10000.',
                ),
              ),
            ),
            pages: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
              ),
            ),
            blocks: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
              ),
            ),
            pageMarkers: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
              ),
            ),
          }),
          v.pipe(
            v.strictObject({ type: v.literal('image') }),
            v.description(
              'Image OCR parser. It has no options. The PDF options (`mode`, `maxPages`, `pages`, `blocks`, `pageMarkers`) do not apply to images.',
            ),
          ),
        ]),
      ),
      ['pdf', 'image'],
    ),
    v.description(
      'Controls how files are processed during scraping. Each item is a parser name (`"pdf"` or `"image"`) or a parser object. Both parsers are on by default.\n\n - **pdf**: PDF content is extracted and converted to markdown format, with billing based on the number of pages (1 credit per page).\n - **image**: Raster images (PNG, JPEG, JPEG 2000, TIFF, GIF, BMP, WebP, AVIF) are OCR\'d as one-page documents and converted to markdown. SVG and HEIC are not supported.\n\nIf you pass a list, parsers that are not in the list are off. For example, `["pdf"]` turns off image OCR, so image URLs fail as unsupported files. When an empty array is passed, the PDF file is returned in base64 encoding with a flat rate of 1 credit for the entire PDF.',
    ),
  ),
  actions: v.optional(
    v.pipe(
      v.array(
        v.union([
          v.union([
            v.strictObject({
              type: v.pipe(
                v.literal('wait'),
                v.description('Wait for a specified amount of milliseconds'),
              ),
              milliseconds: v.pipe(
                v.pipe(v.number(), v.integer(), v.minValue(1)),
                v.description('Number of milliseconds to wait'),
              ),
            }),
            v.strictObject({
              type: v.pipe(
                v.literal('wait'),
                v.description('Wait for a specific element to appear'),
              ),
              selector: v.pipe(
                v.string(),
                v.description('CSS selector to wait for'),
                v.metadata({ examples: ['#my-element'] }),
              ),
            }),
          ]),
          v.object({
            type: v.pipe(
              v.literal('screenshot'),
              v.description(
                "Take a screenshot. The links will be in the response's `actions.screenshots` array.",
              ),
            ),
            fullPage: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
              ),
            ),
            quality: v.optional(
              v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description(
                  'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
                ),
              ),
            ),
            viewport: v.optional(
              v.object({
                width: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The width of the viewport in pixels'),
                ),
                height: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The height of the viewport in pixels'),
                ),
              }),
            ),
          }),
          v.object({
            type: v.pipe(v.literal('click'), v.description('Click on an element')),
            selector: v.pipe(
              v.string(),
              v.description('Query selector to find the element by'),
              v.metadata({ examples: ['#load-more-button'] }),
            ),
            all: v.pipe(
              v.optional(v.boolean(), false),
              v.description(
                'Clicks all elements matched by the selector, not just the first one. Does not throw an error if no elements match the selector.',
              ),
            ),
          }),
          v.object({
            type: v.pipe(
              v.literal('write'),
              v.description(
                "Write text into an input field, text area, or contenteditable element. Note: You must first focus the element using a 'click' action before writing. The text will be typed character by character to simulate keyboard input.",
              ),
            ),
            text: v.pipe(
              v.string(),
              v.description('Text to type'),
              v.metadata({ examples: ['Hello, world!'] }),
            ),
          }),
          v.pipe(
            v.object({
              type: v.pipe(v.literal('press'), v.description('Press a key on the page')),
              key: v.pipe(
                v.string(),
                v.description('Key to press'),
                v.metadata({ examples: ['Enter'] }),
              ),
            }),
            v.description(
              'Press a key on the page. See https://asawicki.info/nosense/doc/devices/keyboard/key_codes.html for key codes.',
            ),
          ),
          v.object({
            type: v.pipe(
              v.literal('scroll'),
              v.description('Scroll the page or a specific element'),
            ),
            direction: v.pipe(
              v.optional(v.picklist(['up', 'down']), 'down'),
              v.description('Direction to scroll'),
            ),
            selector: v.optional(
              v.pipe(
                v.string(),
                v.description('Query selector for the element to scroll'),
                v.metadata({ examples: ['#my-element'] }),
              ),
            ),
          }),
          v.object({
            type: v.pipe(
              v.literal('scrape'),
              v.description('Scrape the current page content, returns the url and the html.'),
            ),
          }),
          v.object({
            type: v.pipe(
              v.literal('executeJavascript'),
              v.description('Execute JavaScript code on the page'),
            ),
            script: v.pipe(
              v.string(),
              v.description('JavaScript code to execute'),
              v.metadata({ examples: ["document.querySelector('.button').click();"] }),
            ),
          }),
          v.object({
            type: v.pipe(
              v.literal('pdf'),
              v.description(
                'Generate a PDF of the current page. The PDF will be returned in the `actions.pdfs` array of the response.',
              ),
            ),
            format: v.pipe(
              v.optional(
                v.picklist([
                  'A0',
                  'A1',
                  'A2',
                  'A3',
                  'A4',
                  'A5',
                  'A6',
                  'Letter',
                  'Legal',
                  'Tabloid',
                  'Ledger',
                ]),
                'Letter',
              ),
              v.description('The page size of the resulting PDF'),
            ),
            landscape: v.pipe(
              v.optional(v.boolean(), false),
              v.description('Whether to generate the PDF in landscape orientation'),
            ),
            scale: v.pipe(
              v.optional(v.number(), 1),
              v.description('The scale multiplier of the resulting PDF'),
            ),
          }),
        ]),
      ),
      v.description('Actions to perform on the page before grabbing the content'),
    ),
  ),
  location: v.optional(
    v.pipe(
      v.object({
        country: v.pipe(
          v.optional(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), 'US'),
          v.description("ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')"),
        ),
        languages: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
            v.description(
              'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
            ),
          ),
        ),
      }),
      v.description(
        "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
      ),
    ),
  ),
  removeBase64Images: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      "Removes all base 64 images from the markdown output, which may be overwhelmingly long. This does not affect html or rawHtml formats. The image's alt text remains in the output, but the URL is replaced with a placeholder.",
    ),
  ),
  blockAds: v.pipe(
    v.optional(v.boolean(), true),
    v.description('Enables ad-blocking and cookie popup blocking.'),
  ),
  proxy: v.pipe(
    v.optional(v.picklist(['basic', 'enhanced', 'auto']), 'auto'),
    v.description(
      'Specifies the type of proxy to use.\n\n - **basic**: Proxies for scraping sites with none to basic anti-bot solutions. Fast and usually works.\n - **enhanced**: Enhanced proxies for scraping sites with advanced anti-bot solutions. Slower, but more reliable on certain sites. Billed at the same credit cost as basic.\n - **auto**: Firecrawl will automatically retry scraping with enhanced proxies if the basic proxy fails. Enhanced proxies carry no credit surcharge, so either way only the regular cost is billed.',
    ),
  ),
  storeInCache: v.pipe(
    v.optional(v.boolean(), true),
    v.description(
      'If true, the page will be stored in the Firecrawl index and cache. Setting this to false is useful if your scraping activity may have data protection concerns. Using some parameters associated with sensitive scraping (e.g. actions, headers) will force this parameter to be false.',
    ),
  ),
  lockdown: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      "If true, serves the request from Firecrawl's cache only and never makes an outbound request to the target URL. Designed for compliance-constrained or air-gapped environments where the scrape request itself could leak sensitive information. On cache miss, returns a 404 with error code SCRAPE_LOCKDOWN_CACHE_MISS (the URL is never logged on miss). Lockdown requests are treated as zero data retention. Default maxAge is extended to 2 years so existing cached pages remain eligible. Billed at 5 credits on hit, 1 credit on cache miss.",
    ),
  ),
  checkPromptInjection: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'When enabled, scans the page content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. Works with any format except rawBase64. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the scrape continues with a warning and the check is not billed.',
    ),
  ),
  redactPII: v.pipe(
    v.optional(v.union([v.boolean(), RedactPIIOptionsSchema]), false),
    v.description(
      'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
    ),
  ),
  profile: v.optional(
    v.pipe(
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
          v.description(
            'A name for the profile. Scrapes with the same name share browser state (cookies, localStorage, sessions).',
          ),
        ),
        saveChanges: v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'When true, browser state is saved back to the profile when the interact session stops. Set to false to load existing data without writing. Only one saving session is allowed at a time.',
          ),
        ),
      }),
      v.description(
        'Enable persistent browser storage across scrape and interact sessions. Pass a profile when scraping to preserve cookies, localStorage, and session data. Sessions with the same profile name share browser state.',
      ),
    ),
  ),
  threatProtection: v.optional(ThreatProtectionOverrideSchema),
  auditMetadata: v.optional(AuditMetadataSchema),
})

export type ScrapeOptions = v.InferOutput<typeof ScrapeOptionsSchema>

export const MonitorTargetSchema = v.union([
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Optional stable ID for this target. Generated if omitted.'),
      ),
    ),
    type: v.literal('scrape'),
    urls: v.pipe(v.array(v.pipe(v.string(), v.url())), v.minLength(1)),
    scrapeOptions: v.optional(ScrapeOptionsSchema),
  }),
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('Optional stable ID for this target. Generated if omitted.'),
      ),
    ),
    type: v.literal('crawl'),
    url: v.pipe(v.string(), v.url()),
    crawlOptions: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Crawl options such as `limit`, `maxDepth`, `includePaths`, and `excludePaths`.',
        ),
      ),
    ),
    scrapeOptions: v.optional(ScrapeOptionsSchema),
  }),
  v.pipe(
    v.object({
      id: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.description('Optional stable ID for this target. Generated if omitted.'),
        ),
      ),
      type: v.literal('search'),
      queries: v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))),
          v.minLength(1),
          v.maxLength(12),
        ),
        v.description('Search queries to run on each check (1-12).'),
      ),
      searchWindow: v.pipe(
        v.optional(v.picklist(['5m', '15m', '1h', '6h', '24h', '7d']), '24h'),
        v.description('Recency filter — only consider results published within this window.'),
      ),
      maxResults: v.pipe(
        v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(50)), 10),
        v.description(
          'Total results to evaluate per check, merged and deduped across all queries (a combined cap, not per-query).',
        ),
      ),
      includeDomains: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(50)),
          v.description('Optional. Restrict results to these domains.'),
        ),
      ),
      excludeDomains: v.optional(
        v.pipe(
          v.pipe(v.array(v.string()), v.maxLength(50)),
          v.description('Optional. Drop results from these domains.'),
        ),
      ),
    }),
    v.description(
      "Runs web search queries on each check and alerts on new results that match the monitor's goal. Requires a non-empty top-level `goal` on the monitor unless `judgeEnabled` is `false`.",
    ),
  ),
])

export type MonitorTarget = v.InferOutput<typeof MonitorTargetSchema>

export const MonitorCreateRequestSchema = v.object({
  name: v.pipe(v.string(), v.maxCodePoints(256)),
  schedule: MonitorScheduleSchema,
  webhook: v.optional(MonitorWebhookSchema),
  notification: v.optional(MonitorNotificationSchema),
  targets: v.pipe(v.array(MonitorTargetSchema), v.minLength(1), v.maxLength(50)),
  retentionDays: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)), 30),
  goal: v.optional(
    v.pipe(
      v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
      v.description(
        'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
      ),
    ),
  ),
  judgeEnabled: v.optional(
    v.pipe(
      v.boolean(),
      v.description(
        'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
      ),
    ),
  ),
})

export type MonitorCreateRequest = v.InferOutput<typeof MonitorCreateRequestSchema>

export const MonitorUpdateRequestSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.maxCodePoints(256)),
      schedule: MonitorScheduleSchema,
      webhook: MonitorWebhookSchema,
      notification: MonitorNotificationSchema,
      targets: v.pipe(v.array(MonitorTargetSchema), v.minLength(1), v.maxLength(50)),
      retentionDays: v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(365)),
      goal: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(2000))),
        v.description(
          'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
        ),
      ),
      judgeEnabled: v.pipe(
        v.boolean(),
        v.description(
          'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
        ),
      ),
      status: v.picklist(['active', 'paused']),
    }),
  ),
  v.description('Partial monitor update payload. Include at least one field.'),
)

export type MonitorUpdateRequest = v.InferOutput<typeof MonitorUpdateRequestSchema>

export const MonitorSummarySchema = v.partial(
  v.object({
    totalPages: v.pipe(v.number(), v.integer()),
    same: v.pipe(v.number(), v.integer()),
    changed: v.pipe(v.number(), v.integer()),
    new: v.pipe(v.number(), v.integer()),
    removed: v.pipe(v.number(), v.integer()),
    error: v.pipe(v.number(), v.integer()),
  }),
)

export type MonitorSummary = v.InferOutput<typeof MonitorSummarySchema>

export const MonitorSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    name: v.string(),
    status: v.picklist(['active', 'paused', 'deleted']),
    schedule: v.partial(v.object({ cron: v.string(), timezone: v.string() })),
    nextRunAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    lastRunAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    currentCheckId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    targets: v.array(MonitorTargetSchema),
    webhook: MonitorWebhookSchema,
    notification: MonitorNotificationSchema,
    retentionDays: v.pipe(v.number(), v.integer()),
    estimatedCreditsPerMonth: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Upper-bound monthly credit estimate. When judging is enabled, actual usage may be lower because judge credits are only charged for changed pages that are judged.',
      ),
    ),
    lastCheckSummary: MonitorSummarySchema,
    goal: v.nullable(v.string()),
    judgeEnabled: v.boolean(),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type Monitor = v.InferOutput<typeof MonitorSchema>

export const MonitorCheckSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    monitorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    status: v.picklist([
      'queued',
      'running',
      'completed',
      'failed',
      'partial',
      'skipped_overlap',
      'skipped_no_credits',
    ]),
    trigger: v.picklist(['scheduled', 'manual']),
    scheduledFor: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    startedAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    finishedAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    estimatedCredits: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Upper-bound credits reserved for this check before Firecrawl knows how many pages changed and require judging.',
      ),
    ),
    reservedCredits: v.nullable(v.pipe(v.number(), v.integer())),
    actualCredits: v.pipe(
      v.nullable(v.pipe(v.number(), v.integer())),
      v.description(
        'Final credits charged for this check after scrapes, crawls, and any changed-page judge calls complete.',
      ),
    ),
    billingStatus: v.string(),
    summary: MonitorSummarySchema,
    targetResults: v.nullable(v.array(v.any())),
    notificationStatus: v.nullable(v.object({})),
    error: v.nullable(v.string()),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    updatedAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type MonitorCheck = v.InferOutput<typeof MonitorCheckSchema>

export const MonitorPageJudgmentSchema = v.nullable(
  v.partial(
    v.object({
      meaningful: v.pipe(
        v.boolean(),
        v.description('Whether the changed page is meaningful for the monitor goal.'),
      ),
      confidence: v.picklist(['high', 'medium', 'low']),
      reason: v.string(),
      meaningfulChanges: v.pipe(
        v.array(
          v.partial(
            v.object({
              type: v.picklist(['added', 'removed', 'changed']),
              before: v.nullable(v.string()),
              after: v.nullable(v.string()),
              reason: v.string(),
            }),
          ),
        ),
        v.description('Goal-relevant changes selected by the judge from the page diff.'),
      ),
    }),
  ),
)

export type MonitorPageJudgment = v.InferOutput<typeof MonitorPageJudgmentSchema>

export const MonitorCheckPageSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    targetId: v.string(),
    url: v.pipe(v.string(), v.url()),
    status: v.picklist(['same', 'new', 'changed', 'removed', 'error']),
    previousScrapeId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    currentScrapeId: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    statusCode: v.nullable(v.pipe(v.number(), v.integer())),
    error: v.nullable(v.string()),
    metadata: v.pipe(
      v.nullable(v.object({})),
      v.description(
        'Extra per-page metadata. For search monitors this includes `searchStatus`, the finer-grained search disposition behind the top-level `status`: `alert` (maps to `new`), `already_seen`, `watching`, `ignored` (all map to `same`), or `skipped` (maps to `error`).',
      ),
    ),
    judgment: MonitorPageJudgmentSchema,
    diff: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            text: v.pipe(
              v.string(),
              v.description(
                'Unified markdown diff. Present on markdown-only and mixed-mode monitors.',
              ),
            ),
            json: v.pipe(
              v.object({}),
              v.description(
                'For markdown-only monitors, a parseDiff AST `{ files: [...] }`. For JSON-extraction (and mixed-mode) monitors, a per-field `{ previous, current }` map keyed by the JSON path into the extraction (e.g. `plans[0].price`).',
              ),
            ),
          }),
        ),
      ),
      v.description(
        "Inline diff artifact when the page changed. The shape depends on what the monitor's scrapeOptions.formats asked for. Markdown-only monitors populate both `text` (unified diff) and `json` (parseDiff AST). JSON-extraction monitors populate `json` as a per-field `{previous, current}` map keyed by JSON path. Mixed-mode monitors (`changeTracking` with both `json` and `git-diff` modes) populate both `text` (markdown sidecar) and `json` (per-field diff).",
      ),
    ),
    snapshot: v.pipe(
      v.nullable(
        v.partial(
          v.object({
            json: v.pipe(
              v.object({}),
              v.description(
                "The full structured JSON extracted on this run, matching the schema/prompt declared on the target's `changeTracking` format.",
              ),
            ),
          }),
        ),
      ),
      v.description(
        'Snapshot of the current JSON extraction at this run. Present on JSON-extraction and mixed-mode monitors; absent for markdown-only monitors.',
      ),
    ),
    createdAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  }),
)

export type MonitorCheckPage = v.InferOutput<typeof MonitorCheckPageSchema>

export const MonitorResponseSchema = v.partial(
  v.object({ success: v.boolean(), data: MonitorSchema }),
)

export type MonitorResponse = v.InferOutput<typeof MonitorResponseSchema>

export const MonitorListResponseSchema = v.partial(
  v.object({ success: v.boolean(), data: v.array(MonitorSchema) }),
)

export type MonitorListResponse = v.InferOutput<typeof MonitorListResponseSchema>

export const MonitorRunResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    data: MonitorCheckSchema,
  }),
)

export type MonitorRunResponse = v.InferOutput<typeof MonitorRunResponseSchema>

export const MonitorCheckListResponseSchema = v.partial(
  v.object({ success: v.boolean(), data: v.array(MonitorCheckSchema) }),
)

export type MonitorCheckListResponse = v.InferOutput<typeof MonitorCheckListResponseSchema>

export const MonitorCheckDetailResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    next: v.pipe(
      v.nullable(v.string()),
      v.description('URL to fetch the next page of monitor check page results, if any.'),
    ),
    data: v.intersect([
      MonitorCheckSchema,
      v.partial(
        v.object({
          pages: v.array(MonitorCheckPageSchema),
          next: v.pipe(
            v.nullable(v.string()),
            v.description('URL to fetch the next page of monitor check page results, if any.'),
          ),
        }),
      ),
    ]),
  }),
)

export type MonitorCheckDetailResponse = v.InferOutput<typeof MonitorCheckDetailResponseSchema>

export const ParseFormatsSchema = v.pipe(
  v.array(
    v.union([
      v.object({ type: v.literal('markdown') }),
      v.object({ type: v.literal('summary') }),
      v.object({ type: v.literal('html') }),
      v.object({ type: v.literal('rawHtml') }),
      v.object({ type: v.literal('links') }),
      v.object({ type: v.literal('images') }),
      v.object({
        type: v.literal('json'),
        schema: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
            ),
          ),
        ),
        prompt: v.optional(
          v.pipe(v.string(), v.description('The prompt to use for the JSON output')),
        ),
      }),
    ]),
  ),
  v.description(
    'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
  ),
)

export type ParseFormats = v.InferOutput<typeof ParseFormatsSchema>

export const ParseOptionsSchema = v.pipe(
  v.object({
    formats: v.optional(ParseFormatsSchema),
    onlyMainContent: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Only return the main content of the page excluding headers, navs, footers, etc.',
      ),
    ),
    includeTags: v.optional(
      v.pipe(v.array(v.string()), v.description('Tags to include in the output.')),
    ),
    excludeTags: v.optional(
      v.pipe(v.array(v.string()), v.description('Tags to exclude from the output.')),
    ),
    headers: v.optional(
      v.pipe(
        v.object({}),
        v.description('Headers to send when additional network requests are required.'),
      ),
    ),
    timeout: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.maxValue(300000)), 30000),
      v.description(
        'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
      ),
    ),
    parsers: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.strictObject({
              type: v.literal('pdf'),
              mode: v.pipe(
                v.optional(v.picklist(['fast', 'auto', 'ocr']), 'auto'),
                v.description(
                  'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
                ),
              ),
              maxPages: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(10000)),
                  v.description('Maximum number of pages to parse from the PDF.'),
                ),
              ),
              pages: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                ),
              ),
              blocks: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                ),
              ),
              pageMarkers: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                ),
              ),
            }),
          ]),
        ),
        v.description('Controls file parser behavior when relevant (for example PDF parser mode).'),
      ),
    ),
    skipTlsVerification: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Skip TLS certificate verification when making requests.'),
    ),
    removeBase64Images: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Remove base64-encoded images from output and keep alt text placeholders.'),
    ),
    blockAds: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Enable ad and cookie popup blocking.'),
    ),
    checkPromptInjection: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
      ),
    ),
    redactPII: v.pipe(
      v.optional(v.union([v.boolean(), RedactPIIOptionsSchema]), false),
      v.description(
        'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
      ),
    ),
    proxy: v.optional(
      v.pipe(
        v.picklist(['basic', 'auto']),
        v.description('Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.'),
      ),
    ),
    origin: v.pipe(
      v.optional(v.string(), 'api'),
      v.description('Origin identifier for analytics and logging.'),
    ),
    integration: v.optional(
      v.pipe(v.nullable(v.string()), v.description('Optional integration identifier.')),
    ),
    auditMetadata: v.optional(AuditMetadataSchema),
    zeroDataRetention: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
      ),
    ),
  }),
  v.description('Optional parse options sent as JSON in the multipart `options` field.'),
)

export type ParseOptions = v.InferOutput<typeof ParseOptionsSchema>

export const DiscoveredToolSchema = v.pipe(
  v.looseObject({
    id: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The tool's identifier, formatted as `provider/capability`. Omitted when `toolDetail` is `compact`.",
        ),
      ),
    ),
    provider: v.pipe(v.string(), v.description('The catalogued provider.')),
    capability: v.pipe(v.string(), v.description('The provider-relative capability.')),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Human-readable name of the tool. Omitted when `toolDetail` is `compact`.'),
      ),
    ),
    description: v.pipe(
      v.string(),
      v.description('Human-readable description of what the tool does.'),
    ),
    creditsCost: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Credits charged per execution of this tool. Omitted when `toolDetail` is `compact`.',
        ),
      ),
    ),
    perRecord: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether `creditsCost` is charged per record returned rather than per call. Omitted when `toolDetail` is `compact`.',
        ),
      ),
    ),
    options: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.looseObject({
              name: v.pipe(v.string(), v.description('The option name.')),
              type: v.pipe(v.string(), v.description("The option's data type.")),
            }),
          ),
        ),
        v.description(
          "The capability's accepted options. Present only when `toolDetail` is `full`.",
        ),
      ),
    ),
    response: v.optional(
      v.pipe(
        v.partial(
          v.looseObject({
            about: v.pipe(
              v.string(),
              v.description('Human-readable description of the response payload.'),
            ),
            key: v.pipe(
              v.string(),
              v.description(
                'The key under which the primary payload is returned, when applicable.',
              ),
            ),
            fields: v.pipe(v.array(v.any()), v.description("The response's documented fields.")),
          }),
        ),
        v.description(
          "Description of the shape of a successful response's `data`. Present only when `toolDetail` is `full`.",
        ),
      ),
    ),
    matchedBy: v.optional(
      v.pipe(
        v.array(v.picklist(['semantic', 'domain'])),
        v.description('Why this tool was surfaced. Omitted when `toolDetail` is `compact`.'),
      ),
    ),
    matchedUrls: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'URLs whose domain matched this tool, when matched by domain. Omitted when `toolDetail` is `compact`.',
        ),
      ),
    ),
  }),
  v.description(
    'A catalogued provider tool discovered via Alexandria, semantic search, or domain matching. The `toolDetail` request parameter sets which fields appear: `compact` returns only `provider`, `capability`, and `description`; `summary` adds the other fields except `options` and `response`; `full` also adds `options`, `response`, and `examples`.',
  ),
)

export type DiscoveredTool = v.InferOutput<typeof DiscoveredToolSchema>

export const ScrapeResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    data: v.partial(
      v.object({
        markdown: v.string(),
        pages: v.pipe(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  pageNumber: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('1-based physical PDF page number.'),
                  ),
                  markdown: v.string(),
                }),
              ),
            ),
          ),
          v.description(
            'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
          ),
        ),
        blocks: v.pipe(
          v.nullable(
            v.array(
              v.partial(
                v.object({
                  pageNumber: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('1-based physical PDF page number.'),
                  ),
                  width: v.pipe(
                    v.nullable(v.number()),
                    v.description(
                      'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                    ),
                  ),
                  height: v.pipe(
                    v.nullable(v.number()),
                    v.description('Page render height in px. Null for pages that never rendered.'),
                  ),
                  status: v.pipe(
                    v.string(),
                    v.description('Page-level rollup: ok | partial | failed.'),
                  ),
                  items: v.array(
                    v.partial(
                      v.object({
                        id: v.pipe(
                          v.string(),
                          v.description(
                            'Stable within a response: p<page>.b<index in reading order>.',
                          ),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                          ),
                        ),
                        label: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Raw layout-model label, passthrough for forward compatibility.',
                          ),
                        ),
                        bbox: v.pipe(
                          v.nullable(v.pipe(v.array(v.number()), v.length(4))),
                          v.description(
                            '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                          ),
                        ),
                        content: v.pipe(
                          v.string(),
                          v.description(
                            'Markdown fragment this block contributed to the document markdown.',
                          ),
                        ),
                        markdownSpan: v.pipe(
                          v.nullable(v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2))),
                          v.description(
                            "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                          ),
                        ),
                        readingOrder: v.pipe(v.number(), v.integer()),
                        source: v.pipe(
                          v.nullable(v.string()),
                          v.description(
                            'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                          ),
                        ),
                        confidence: v.partial(
                          v.object({
                            layout: v.pipe(
                              v.nullable(v.number()),
                              v.description(
                                'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                              ),
                            ),
                            ocr: v.pipe(
                              v.nullable(v.number()),
                              v.description(
                                'Text confidence when the source path provides one; null otherwise.',
                              ),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
              ),
            ),
          ),
          v.description(
            'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
          ),
        ),
        summary: v.pipe(
          v.nullable(v.string()),
          v.description('Summary of the page if `summary` is in `formats`'),
        ),
        html: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Cleaned HTML of the page if `html` is in `formats`. Removes `<script>`, `<style>`, `<noscript>`, `<meta>`, and `<head>` tags; converts relative URLs to absolute; resolves responsive image `srcset` to the largest version. Respects `onlyMainContent`, `includeTags`, and `excludeTags` filters.',
          ),
        ),
        rawHtml: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The exact, unmodified HTML as received from the page if `rawHtml` is in `formats`. No cleaning or filtering is applied.',
          ),
        ),
        rawBase64: v.pipe(
          v.nullable(v.string()),
          v.description(
            'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
          ),
        ),
        screenshot: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Screenshot of the page if `screenshot` is in `formats`. Screenshots expire after 24 hours and can no longer be downloaded.',
          ),
        ),
        audio: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
          ),
        ),
        video: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
          ),
        ),
        answer: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Natural-language answer to the question supplied via the `question` format. Only present if a `question` format object was included in `formats`.',
          ),
        ),
        highlights: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Relevant source text selected by the `highlights` format. Only present if a `highlights` format object was included in `formats`.',
          ),
        ),
        links: v.pipe(
          v.array(v.string()),
          v.description('List of links on the page if `links` is in `formats`'),
        ),
        attributes: v.pipe(
          v.array(
            v.partial(
              v.object({
                selector: v.string(),
                attribute: v.string(),
                values: v.array(v.string()),
              }),
            ),
          ),
          v.description(
            'Attribute values extracted by the `attributes` format. Only present if an `attributes` format object was included in `formats`.',
          ),
        ),
        actions: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                screenshots: v.pipe(
                  v.array(v.pipe(v.string(), v.url())),
                  v.description(
                    'Screenshot URLs, in the same order as the screenshot actions provided.',
                  ),
                ),
                scrapes: v.pipe(
                  v.array(v.partial(v.object({ url: v.string(), html: v.string() }))),
                  v.description(
                    'Scrape contents, in the same order as the scrape actions provided.',
                  ),
                ),
                javascriptReturns: v.pipe(
                  v.array(v.partial(v.object({ type: v.string(), value: v.any() }))),
                  v.description(
                    'JavaScript return values, in the same order as the executeJavascript actions provided.',
                  ),
                ),
                pdfs: v.pipe(
                  v.array(v.string()),
                  v.description('PDFs generated, in the same order as the pdf actions provided.'),
                ),
              }),
            ),
          ),
          v.description(
            'Results of the actions specified in the `actions` parameter. Only present if the `actions` parameter was provided in the request',
          ),
        ),
        metadata: v.partial(
          v.object({
            title: v.pipe(
              v.union([v.string(), v.array(v.string())]),
              v.description('Title extracted from the page, can be a string or array of strings'),
            ),
            description: v.pipe(
              v.union([v.string(), v.array(v.string())]),
              v.description(
                'Description extracted from the page, can be a string or array of strings',
              ),
            ),
            language: v.pipe(
              v.nullable(v.union([v.string(), v.array(v.string())])),
              v.description(
                'Language extracted from the page, can be a string or array of strings',
              ),
            ),
            sourceURL: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description(
                "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
              ),
            ),
            url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('The final URL of the page after all redirects have been followed.'),
            ),
            keywords: v.pipe(
              v.union([v.string(), v.array(v.string())]),
              v.description(
                'Keywords extracted from the page, can be a string or array of strings',
              ),
            ),
            ogLocaleAlternate: v.pipe(
              v.array(v.string()),
              v.description('Alternative locales for the page'),
            ),
            '<any other metadata> ': v.pipe(
              v.union([v.string(), v.array(v.string())]),
              v.description(
                'Other metadata extracted from HTML, can be a string or array of strings',
              ),
            ),
            statusCode: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The status code of the page'),
            ),
            numPages: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
              ),
            ),
            totalPages: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description(
                "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
              ),
            ),
            contentType: v.pipe(
              v.string(),
              v.description(
                'The content type (MIME type) of the page, e.g. text/html, application/pdf',
              ),
            ),
            error: v.pipe(v.nullable(v.string()), v.description('The error message of the page')),
            concurrencyLimited: v.pipe(
              v.boolean(),
              v.description('Whether this scrape was throttled due to team concurrency limits'),
            ),
            concurrencyQueueDurationMs: v.pipe(
              v.number(),
              v.description(
                'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
              ),
            ),
            provider: v.pipe(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('The provider that returned the data.')),
                  creditsCost: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('What that access cost, in credits.'),
                  ),
                  steps: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          provider: v.string(),
                          status: v.picklist(['matched', 'not_found', 'error']),
                          creditsCost: v.pipe(v.number(), v.integer()),
                        }),
                      ),
                    ),
                    v.description('Each provider tried, in order.'),
                  ),
                }),
              ),
              v.description('Set when a third-party data provider served the URL.'),
            ),
          }),
        ),
        warning: v.pipe(
          v.nullable(v.string()),
          v.description(
            'Can be displayed when using LLM Extraction. Warning message will let you know any issues with the extraction.',
          ),
        ),
        changeTracking: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                previousScrapeAt: v.pipe(
                  v.nullable(
                    v.pipe(
                      v.string(),
                      v.regex(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ),
                  ),
                  v.description(
                    'The timestamp of the previous scrape that the current page is being compared against. Null if no previous scrape exists.',
                  ),
                ),
                changeStatus: v.pipe(
                  v.picklist(['new', 'same', 'changed', 'removed']),
                  v.description(
                    "The result of the comparison between the two page versions. 'new' means this page did not exist before, 'same' means content has not changed, 'changed' means content has changed, 'removed' means the page was removed.",
                  ),
                ),
                visibility: v.pipe(
                  v.picklist(['visible', 'hidden']),
                  v.description(
                    "The visibility of the current page/URL. 'visible' means the URL was discovered through an organic route (links or sitemap), 'hidden' means the URL was discovered through memory from previous crawls.",
                  ),
                ),
                diff: v.pipe(
                  v.nullable(v.string()),
                  v.description(
                    "Git-style diff of changes when using 'git-diff' mode. Only present when the mode is set to 'git-diff'.",
                  ),
                ),
                json: v.pipe(
                  v.nullable(v.object({})),
                  v.description(
                    "JSON comparison results when using 'json' mode. Only present when the mode is set to 'json'. This will emit a list of all the keys and their values from the `previous` and `current` scrapes based on the type defined in the `schema`. Example [here](/features/change-tracking)",
                  ),
                ),
              }),
            ),
          ),
          v.description(
            'Change tracking information if `changeTracking` is in `formats`. Only present when the `changeTracking` format is requested.',
          ),
        ),
        branding: v.pipe(
          v.nullable(
            v.partial(
              v.object({
                colorScheme: v.pipe(
                  v.picklist(['light', 'dark']),
                  v.description('The detected color scheme of the page.'),
                ),
                logo: v.pipe(v.nullable(v.string()), v.description('URL of the primary logo.')),
                colors: v.pipe(
                  v.nullable(
                    v.partial(
                      v.object({
                        primary: v.pipe(v.string(), v.description('Primary brand color (hex).')),
                        secondary: v.pipe(
                          v.string(),
                          v.description('Secondary brand color (hex).'),
                        ),
                        accent: v.pipe(v.string(), v.description('Accent color (hex).')),
                        background: v.pipe(v.string(), v.description('Background color (hex).')),
                        textPrimary: v.pipe(v.string(), v.description('Primary text color (hex).')),
                        textSecondary: v.pipe(
                          v.string(),
                          v.description('Secondary text color (hex).'),
                        ),
                        link: v.pipe(v.string(), v.description('Link color (hex).')),
                        success: v.pipe(v.string(), v.description('Success/positive color (hex).')),
                        warning: v.pipe(v.string(), v.description('Warning color (hex).')),
                        error: v.pipe(v.string(), v.description('Error/danger color (hex).')),
                      }),
                    ),
                  ),
                  v.description('Brand colors extracted from the page.'),
                ),
                fonts: v.pipe(
                  v.nullable(
                    v.array(
                      v.partial(
                        v.object({
                          family: v.pipe(v.string(), v.description('Font family name.')),
                        }),
                      ),
                    ),
                  ),
                  v.description('Array of font families used on the page.'),
                ),
                typography: v.pipe(
                  v.nullable(
                    v.partial(
                      v.object({
                        fontFamilies: v.pipe(
                          v.partial(
                            v.object({
                              primary: v.pipe(v.string(), v.description('Primary font family.')),
                              heading: v.pipe(v.string(), v.description('Heading font family.')),
                              code: v.pipe(
                                v.string(),
                                v.description('Code/monospace font family.'),
                              ),
                            }),
                          ),
                          v.description('Font families by role.'),
                        ),
                        fontSizes: v.pipe(
                          v.partial(
                            v.object({
                              h1: v.string(),
                              h2: v.string(),
                              h3: v.string(),
                              body: v.string(),
                            }),
                          ),
                          v.description('Font sizes for different text levels.'),
                        ),
                        fontWeights: v.pipe(
                          v.partial(
                            v.object({
                              light: v.pipe(v.number(), v.integer()),
                              regular: v.pipe(v.number(), v.integer()),
                              medium: v.pipe(v.number(), v.integer()),
                              bold: v.pipe(v.number(), v.integer()),
                            }),
                          ),
                          v.description('Font weight definitions.'),
                        ),
                        lineHeights: v.pipe(
                          v.partial(v.object({ heading: v.string(), body: v.string() })),
                          v.description('Line height values for different text types.'),
                        ),
                      }),
                    ),
                  ),
                  v.description('Detailed typography information.'),
                ),
                spacing: v.pipe(
                  v.nullable(
                    v.partial(
                      v.object({
                        baseUnit: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('Base spacing unit in pixels.'),
                        ),
                        borderRadius: v.pipe(v.string(), v.description('Default border radius.')),
                        padding: v.pipe(v.object({}), v.description('Padding values.')),
                        margins: v.pipe(v.object({}), v.description('Margin values.')),
                      }),
                    ),
                  ),
                  v.description('Spacing and layout information.'),
                ),
                components: v.pipe(
                  v.nullable(
                    v.partial(
                      v.object({
                        buttonPrimary: v.pipe(
                          v.partial(
                            v.object({
                              background: v.string(),
                              textColor: v.string(),
                              borderRadius: v.string(),
                            }),
                          ),
                          v.description('Primary button styles.'),
                        ),
                        buttonSecondary: v.pipe(
                          v.partial(
                            v.object({
                              background: v.string(),
                              textColor: v.string(),
                              borderColor: v.string(),
                              borderRadius: v.string(),
                            }),
                          ),
                          v.description('Secondary button styles.'),
                        ),
                        input: v.pipe(v.object({}), v.description('Input field styles.')),
                      }),
                    ),
                  ),
                  v.description('UI component styles.'),
                ),
                icons: v.pipe(v.nullable(v.object({})), v.description('Icon style information.')),
                images: v.pipe(
                  v.nullable(
                    v.partial(
                      v.object({
                        logo: v.pipe(v.string(), v.description('Logo image URL.')),
                        favicon: v.pipe(v.string(), v.description('Favicon URL.')),
                        ogImage: v.pipe(v.string(), v.description('Open Graph image URL.')),
                      }),
                    ),
                  ),
                  v.description('Brand images.'),
                ),
                animations: v.pipe(
                  v.nullable(v.object({})),
                  v.description('Animation and transition settings.'),
                ),
                layout: v.pipe(
                  v.nullable(v.object({})),
                  v.description('Layout configuration (grid, header/footer heights).'),
                ),
                personality: v.pipe(
                  v.nullable(v.object({})),
                  v.description('Brand personality traits (tone, energy, target audience).'),
                ),
              }),
            ),
          ),
          v.description(
            'Branding information extracted from the page if `branding` is in `formats`. Includes colors, fonts, typography, spacing, components, and more.',
          ),
        ),
        product: v.pipe(
          v.nullable(
            v.object({
              title: v.pipe(v.string(), v.description('The product title.')),
              brand: v.optional(
                v.pipe(v.string(), v.description('The product brand or manufacturer.')),
              ),
              category: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The product category, optionally as a breadcrumb path (e.g. 'Electronics > Audio > Headphones').",
                  ),
                ),
              ),
              url: v.pipe(v.string(), v.description('The canonical URL of the product page.')),
              description: v.optional(
                v.pipe(v.string(), v.description('The product description.')),
              ),
              variants: v.pipe(
                v.array(
                  v.object({
                    id: v.optional(v.pipe(v.string(), v.description('The variant identifier.'))),
                    sku: v.optional(v.pipe(v.string(), v.description('The variant SKU.'))),
                    title: v.optional(v.pipe(v.string(), v.description('The variant title.'))),
                    values: v.optional(
                      v.pipe(
                        v.record(v.string(), v.string()),
                        v.description('The variant option values (e.g. { "color": "Black" }).'),
                      ),
                    ),
                    price: v.optional(
                      v.pipe(
                        v.object({
                          amount: v.pipe(v.number(), v.description('The numeric price amount.')),
                          currency: v.optional(
                            v.pipe(
                              v.string(),
                              v.description("The ISO 4217 currency code (e.g. 'USD')."),
                            ),
                          ),
                          formatted: v.optional(
                            v.pipe(
                              v.string(),
                              v.description("The price formatted for display (e.g. '$199.99')."),
                            ),
                          ),
                        }),
                        v.description('The current price of the variant.'),
                      ),
                    ),
                    sale: v.optional(
                      v.pipe(
                        v.object({
                          originalPrice: v.pipe(
                            v.object({
                              amount: v.pipe(
                                v.number(),
                                v.description('The numeric price amount.'),
                              ),
                              currency: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description("The ISO 4217 currency code (e.g. 'USD')."),
                                ),
                              ),
                              formatted: v.optional(
                                v.pipe(
                                  v.string(),
                                  v.description(
                                    "The price formatted for display (e.g. '$249.99').",
                                  ),
                                ),
                              ),
                            }),
                            v.description('The original (pre-discount) price of the variant.'),
                          ),
                        }),
                        v.description(
                          'Sale/discount information for the variant, present when the variant is discounted.',
                        ),
                      ),
                    ),
                    availability: v.pipe(
                      v.object({
                        inStock: v.pipe(
                          v.nullable(v.boolean()),
                          v.description(
                            'true when the page says the variant is in stock, false when it says it is out of stock, and null when the page does not state stock.',
                          ),
                        ),
                        text: v.optional(
                          v.pipe(
                            v.string(),
                            v.description("Human-readable availability text (e.g. 'In Stock')."),
                          ),
                        ),
                      }),
                      v.description(
                        'The availability of the variant. Always present on a variant.',
                      ),
                    ),
                    images: v.optional(
                      v.pipe(
                        v.array(
                          v.object({
                            url: v.pipe(v.string(), v.description('Image URL.')),
                            alt: v.optional(
                              v.pipe(v.string(), v.description('Alternative text for the image.')),
                            ),
                          }),
                        ),
                        v.description('Variant images.'),
                      ),
                    ),
                  }),
                ),
                v.description('Product variants (e.g. different colors or sizes).'),
              ),
            }),
          ),
          v.description(
            'Product information extracted from the page if `product` is in `formats`. Includes title, brand, category, description, and variants. Pricing, availability, and images live on each variant.',
          ),
        ),
        menu: v.pipe(
          v.nullable(
            v.object({
              isMenu: v.pipe(
                v.boolean(),
                v.description('Whether the page was identified as a menu.'),
              ),
              confidence: v.optional(
                v.pipe(
                  v.number(),
                  v.description('A confidence score between 0 and 1 for the menu extraction.'),
                ),
              ),
              merchant: v.optional(
                v.pipe(
                  v.object({
                    name: v.pipe(v.string(), v.description('The merchant name.')),
                    type: v.optional(
                      v.pipe(v.string(), v.description("The merchant type (e.g. 'restaurant').")),
                    ),
                  }),
                  v.description('The merchant the menu belongs to.'),
                ),
              ),
              currency: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    "The ISO 4217 currency code for the menu (e.g. 'USD'), reported only when the page sources it.",
                  ),
                ),
              ),
              sections: v.pipe(
                v.array(
                  v.object({
                    id: v.optional(v.pipe(v.string(), v.description('The section identifier.'))),
                    name: v.pipe(v.string(), v.description('The section name.')),
                    description: v.optional(
                      v.pipe(v.nullable(v.string()), v.description('The section description.')),
                    ),
                    items: v.pipe(
                      v.array(
                        v.object({
                          id: v.optional(v.pipe(v.string(), v.description('The item identifier.'))),
                          name: v.pipe(v.string(), v.description('The item name.')),
                          description: v.optional(
                            v.pipe(v.nullable(v.string()), v.description('The item description.')),
                          ),
                          images: v.optional(
                            v.pipe(
                              v.array(
                                v.object({
                                  url: v.pipe(v.string(), v.description('Image URL.')),
                                  alt: v.optional(
                                    v.pipe(
                                      v.nullable(v.string()),
                                      v.description('Alternative text for the image.'),
                                    ),
                                  ),
                                }),
                              ),
                              v.description('Item images.'),
                            ),
                          ),
                          price: v.optional(
                            v.pipe(
                              v.object({
                                amount: v.pipe(
                                  v.number(),
                                  v.description('The numeric price amount.'),
                                ),
                                currency: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description("The ISO 4217 currency code (e.g. 'USD')."),
                                  ),
                                ),
                                formatted: v.optional(
                                  v.pipe(
                                    v.string(),
                                    v.description(
                                      "The price formatted for display (e.g. '$7.99').",
                                    ),
                                  ),
                                ),
                              }),
                              v.description('The price of the item.'),
                            ),
                          ),
                          availability: v.optional(
                            v.pipe(
                              v.object({
                                inStock: v.pipe(
                                  v.boolean(),
                                  v.description('Whether the item is available.'),
                                ),
                                text: v.optional(
                                  v.pipe(
                                    v.nullable(v.string()),
                                    v.description('Human-readable availability text.'),
                                  ),
                                ),
                              }),
                              v.description('The availability of the item.'),
                            ),
                          ),
                          dietary: v.optional(
                            v.pipe(
                              v.array(v.string()),
                              v.description("Dietary tags for the item (e.g. ['vegetarian'])."),
                            ),
                          ),
                          calories: v.optional(
                            v.pipe(
                              v.nullable(v.number()),
                              v.description("The item's calorie count."),
                            ),
                          ),
                          optionGroups: v.optional(
                            v.pipe(
                              v.array(v.object({})),
                              v.description('Option/modifier groups for the item.'),
                            ),
                          ),
                          identifiers: v.optional(
                            v.pipe(
                              v.partial(
                                v.object({
                                  merchantItemId: v.pipe(
                                    v.string(),
                                    v.description("The merchant's own item ID."),
                                  ),
                                }),
                              ),
                              v.description('Merchant-specific identifiers for the item.'),
                            ),
                          ),
                          url: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('The canonical URL of the item.'),
                            ),
                          ),
                          sourceUrl: v.optional(
                            v.pipe(
                              v.nullable(v.string()),
                              v.description('The URL the item was extracted from.'),
                            ),
                          ),
                        }),
                      ),
                      v.description('The items in the section.'),
                    ),
                  }),
                ),
                v.description("Menu sections (e.g. 'Appetizers', 'Entrees')."),
              ),
              sourceUrl: v.optional(
                v.pipe(
                  v.nullable(v.string()),
                  v.description('The URL the menu was extracted from.'),
                ),
              ),
            }),
          ),
          v.description(
            'Menu information extracted from the page if `menu` is in `formats`. Includes the merchant, currency, and a list of sections, where each section carries items with description, images, price, availability, dietary tags, calories, and option groups.',
          ),
        ),
        tools: v.pipe(
          v.nullable(v.array(DiscoveredToolSchema)),
          v.description(
            "Tool contracts matched to the scraped page's domain. Present only when `domainTools` is `true` on the request. Requires Alexandria access and no zero data retention (403 otherwise); free.",
          ),
        ),
      }),
    ),
  }),
)

export type ScrapeResponse = v.InferOutput<typeof ScrapeResponseSchema>

export const FindToolsOptionsSchema = v.pipe(
  v.partial(
    v.object({
      query: v.pipe(
        v.string(),
        v.description(
          'Natural-language description of the data you need. Returns tools that match by meaning.',
        ),
      ),
      urls: v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description('Website URLs. Returns tools whose provider matches the domain of a URL.'),
      ),
      providers: v.pipe(
        v.array(v.string()),
        v.description('Provider IDs to browse, e.g. `particle`.'),
      ),
      categories: v.pipe(v.array(v.string()), v.description('Category IDs to browse.')),
      groups: v.pipe(v.array(v.string()), v.description('Group IDs to browse.')),
      capabilities: v.pipe(v.array(v.string()), v.description('Exact capability IDs to return.')),
      level: v.pipe(
        v.picklist(['providers', 'groups', 'tools']),
        v.description('The catalogue level to list in `items`.'),
      ),
      expand: v.pipe(
        v.array(v.picklist(['options', 'response', 'examples'])),
        v.description(
          'Contract parts to include on each tool. Use `["options", "response"]` for inputs and output shape, add `examples` for example payloads, or use `[]` for compact results.',
        ),
      ),
      limit: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1)),
        v.description('Maximum number of items on the page.'),
      ),
      offset: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Number of items to skip, for pagination.'),
      ),
    }),
  ),
  v.description(
    'Options for the Find Tools capability (`provider: firecrawl`, `capability: find-tools`) in an `alexandria` call. Find Tools is free and does not execute the tools it returns. All fields are optional. Selectors narrow the results.',
  ),
)

export type FindToolsOptions = v.InferOutput<typeof FindToolsOptionsSchema>

export const AlexandriaCallSchema = v.pipe(
  v.object({
    provider: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('The catalogued provider to call, e.g. `fred`.'),
    ),
    capability: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
      v.description('The provider-relative capability to invoke, e.g. `series/observations`.'),
    ),
    options: v.pipe(
      v.optional(
        v.union([
          FindToolsOptionsSchema,
          v.pipe(
            v.any(),
            v.description('Options for any other capability, as its contract defines them.'),
          ),
        ]),
        {},
      ),
      v.description(
        'Capability-specific options passed through to the provider tool. For Find Tools (`provider: firecrawl`, `capability: find-tools`), use `FindToolsOptions`.',
      ),
    ),
  }),
  v.description('A single provider tool to execute from the Alexandria catalogue.'),
)

export type AlexandriaCall = v.InferOutput<typeof AlexandriaCallSchema>

export const FindToolsDataSchema = v.pipe(
  v.object({
    level: v.pipe(
      v.picklist(['providers', 'groups', 'tools']),
      v.description('The catalogue level of the items on this page.'),
    ),
    items: v.pipe(
      v.array(
        v.looseObject({
          id: v.pipe(v.string(), v.description("The entry's identifier.")),
          name: v.pipe(v.string(), v.description('Human-readable name of the entry.')),
          next: v.optional(
            v.pipe(
              AlexandriaCallSchema,
              v.description('An `alexandria` call that returns more detail for this entry.'),
            ),
          ),
          execute: v.optional(
            v.pipe(
              v.object({ provider: v.string(), capability: v.string() }),
              v.description(
                'The `provider` and `capability` to put in an `alexandria` call to execute this tool.',
              ),
            ),
          ),
        }),
      ),
      v.description(
        'Catalogue entries at `level`. At the `tools` level, each item also has the tool fields of `DiscoveredTool` (`provider`, `capability`, `description`, `creditsCost`, `perRecord`), plus `options` and `response` when `expand` asks for them.',
      ),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Total number of entries that match the selectors.'),
    ),
    next: v.optional(
      v.pipe(
        v.nullable(AlexandriaCallSchema),
        v.description(
          'An `alexandria` call for the next page of this listing, or `null` on the last page.',
        ),
      ),
    ),
  }),
  v.description(
    'One page of the Alexandria catalogue, returned in `data.alexandria[].data` for a Find Tools call. The call costs 0 credits.',
  ),
)

export type FindToolsData = v.InferOutput<typeof FindToolsDataSchema>

export const AlexandriaResultSchema = v.pipe(
  v.union([
    v.object({
      provider: v.pipe(v.string(), v.description('The provider that was called.')),
      capability: v.pipe(v.string(), v.description('The capability that was invoked.')),
      creditsCost: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description('Credits charged for this call.'),
      ),
      data: v.pipe(
        v.union([
          FindToolsDataSchema,
          v.pipe(
            v.any(),
            v.description('The response of any other capability, as its contract defines it.'),
          ),
        ]),
        v.description(
          "The provider's response payload. For Find Tools (`provider: firecrawl`, `capability: find-tools`), this is a `FindToolsData` page.",
        ),
      ),
      records: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of records returned, when applicable.'),
        ),
      ),
      upstreamStatus: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('HTTP status code returned by the upstream provider, when applicable.'),
        ),
      ),
    }),
    v.object({
      provider: v.optional(v.pipe(v.string(), v.description('The provider that was called.'))),
      capability: v.optional(v.pipe(v.string(), v.description('The capability that was invoked.'))),
      creditsCost: v.pipe(
        v.optional(v.pipe(v.number(), v.integer()), 0),
        v.description('Always 0 for a failed call.'),
      ),
      error: v.object({
        code: v.pipe(v.string(), v.description('Machine-readable error code for this call.')),
        message: v.pipe(v.string(), v.description('Human-readable error message for this call.')),
        status: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('HTTP status code returned by the upstream provider, when applicable.'),
          ),
        ),
      }),
    }),
  ]),
  v.description(
    'The outcome of one executed Alexandria call, returned in the same order as the request.',
  ),
)

export type AlexandriaResult = v.InferOutput<typeof AlexandriaResultSchema>

export const AlexandriaScrapeResponseSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    scrape_id: v.pipe(
      v.string(),
      v.description(
        'Identifier for this request. A completed request replays the same response and `scrape_id` when retried with the same `x-request-id`.',
      ),
    ),
    data: v.object({
      alexandria: v.pipe(
        v.array(AlexandriaResultSchema),
        v.description(
          'Results for each requested Alexandria call, in the same order as the request.',
        ),
      ),
      creditsCost: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Sum of `creditsCost` across successful items.'),
      ),
    }),
  }),
  v.description(
    'Response returned when the request executed Alexandria provider tools instead of scraping a URL.',
  ),
)

export type AlexandriaScrapeResponse = v.InferOutput<typeof AlexandriaScrapeResponseSchema>

export const CrawlStatusResponseObjSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description(
        'The current status of the crawl. Can be `scraping`, `completed`, or `failed`.',
      ),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of pages that were attempted to be crawled.'),
    ),
    completed: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of pages that have been successfully crawled.'),
    ),
    creditsUsed: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of credits used for the crawl.'),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the crawl will expire.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the crawl was started.'),
    ),
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the crawl finished. Present only when the crawl is in a terminal state (`completed`, `failed`, or `cancelled`).',
      ),
    ),
    duration: v.pipe(
      v.number(),
      v.description(
        'Crawl duration in seconds. For terminal crawls, this is the elapsed time from `createdAt` to `completedAt`. For in-progress crawls, it is the elapsed time from `createdAt` to now.',
      ),
    ),
    next: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The URL to retrieve the next 10MB of data. Returned if the crawl is not completed or if the response is larger than 10MB.',
      ),
    ),
    data: v.pipe(
      v.array(
        v.partial(
          v.object({
            markdown: v.string(),
            pages: v.pipe(
              v.nullable(
                v.array(
                  v.partial(
                    v.object({
                      pageNumber: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('1-based physical PDF page number.'),
                      ),
                      markdown: v.string(),
                    }),
                  ),
                ),
              ),
              v.description(
                'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
              ),
            ),
            blocks: v.pipe(
              v.nullable(
                v.array(
                  v.partial(
                    v.object({
                      pageNumber: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('1-based physical PDF page number.'),
                      ),
                      width: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                        ),
                      ),
                      height: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Page render height in px. Null for pages that never rendered.',
                        ),
                      ),
                      status: v.pipe(
                        v.string(),
                        v.description('Page-level rollup: ok | partial | failed.'),
                      ),
                      items: v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description(
                                'Stable within a response: p<page>.b<index in reading order>.',
                              ),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                              ),
                            ),
                            label: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Raw layout-model label, passthrough for forward compatibility.',
                              ),
                            ),
                            bbox: v.pipe(
                              v.nullable(v.pipe(v.array(v.number()), v.length(4))),
                              v.description(
                                '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                              ),
                            ),
                            content: v.pipe(
                              v.string(),
                              v.description(
                                'Markdown fragment this block contributed to the document markdown.',
                              ),
                            ),
                            markdownSpan: v.pipe(
                              v.nullable(
                                v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
                              ),
                              v.description(
                                "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                              ),
                            ),
                            readingOrder: v.pipe(v.number(), v.integer()),
                            source: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                              ),
                            ),
                            confidence: v.partial(
                              v.object({
                                layout: v.pipe(
                                  v.nullable(v.number()),
                                  v.description(
                                    'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                                  ),
                                ),
                                ocr: v.pipe(
                                  v.nullable(v.number()),
                                  v.description(
                                    'Text confidence when the source path provides one; null otherwise.',
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              v.description(
                'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
              ),
            ),
            html: v.pipe(
              v.nullable(v.string()),
              v.description('HTML version of the content on page if `includeHtml`  is true'),
            ),
            rawHtml: v.pipe(
              v.nullable(v.string()),
              v.description('Raw HTML content of the page if `includeRawHtml`  is true'),
            ),
            rawBase64: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
              ),
            ),
            links: v.pipe(
              v.array(v.string()),
              v.description('List of links on the page if `includeLinks` is true'),
            ),
            screenshot: v.pipe(
              v.nullable(v.string()),
              v.description('Screenshot of the page if `includeScreenshot` is true'),
            ),
            metadata: v.partial(
              v.object({
                title: v.pipe(
                  v.union([v.string(), v.array(v.string())]),
                  v.description(
                    'Title extracted from the page, can be a string or array of strings',
                  ),
                ),
                description: v.pipe(
                  v.union([v.string(), v.array(v.string())]),
                  v.description(
                    'Description extracted from the page, can be a string or array of strings',
                  ),
                ),
                language: v.pipe(
                  v.nullable(v.union([v.string(), v.array(v.string())])),
                  v.description(
                    'Language extracted from the page, can be a string or array of strings',
                  ),
                ),
                sourceURL: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description(
                    "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                  ),
                ),
                url: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description(
                    'The final URL of the page after all redirects have been followed.',
                  ),
                ),
                keywords: v.pipe(
                  v.union([v.string(), v.array(v.string())]),
                  v.description(
                    'Keywords extracted from the page, can be a string or array of strings',
                  ),
                ),
                ogLocaleAlternate: v.pipe(
                  v.array(v.string()),
                  v.description('Alternative locales for the page'),
                ),
                '<any other metadata> ': v.string(),
                statusCode: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The status code of the page'),
                ),
                numPages: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                  ),
                ),
                totalPages: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                  ),
                ),
                error: v.pipe(
                  v.nullable(v.string()),
                  v.description('The error message of the page'),
                ),
                concurrencyLimited: v.pipe(
                  v.boolean(),
                  v.description('Whether this scrape was throttled due to team concurrency limits'),
                ),
                concurrencyQueueDurationMs: v.pipe(
                  v.number(),
                  v.description(
                    'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
      v.description('The data of the crawl.'),
    ),
  }),
)

export type CrawlStatusResponseObj = v.InferOutput<typeof CrawlStatusResponseObjSchema>

export const CrawlErrorsResponseObjSchema = v.partial(
  v.object({
    errors: v.pipe(
      v.array(
        v.partial(
          v.object({
            id: v.string(),
            timestamp: v.pipe(v.nullable(v.string()), v.description('ISO timestamp of failure')),
            url: v.pipe(v.string(), v.description('Scraped URL')),
            error: v.pipe(v.string(), v.description('Error message')),
          }),
        ),
      ),
      v.description('Errored scrape jobs and error details'),
    ),
    robotsBlocked: v.pipe(
      v.array(v.string()),
      v.description('List of URLs that were attempted in scraping but were blocked by robots.txt'),
    ),
  }),
)

export type CrawlErrorsResponseObj = v.InferOutput<typeof CrawlErrorsResponseObjSchema>

export const BatchScrapeStatusResponseObjSchema = v.partial(
  v.object({
    status: v.pipe(
      v.string(),
      v.description(
        'The current status of the batch scrape. Can be `scraping`, `completed`, or `failed`.',
      ),
    ),
    total: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The total number of pages that were attempted to be scraped.'),
    ),
    completed: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of pages that have been successfully scraped.'),
    ),
    creditsUsed: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The number of credits used for the batch scrape.'),
    ),
    expiresAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch scrape will expire.'),
    ),
    createdAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the batch scrape was started.'),
    ),
    completedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the batch scrape finished. Present only when the batch scrape is in a terminal state (`completed`, `failed`, or `cancelled`).',
      ),
    ),
    duration: v.pipe(
      v.number(),
      v.description(
        'Batch scrape duration in seconds. For terminal batch scrapes, this is the elapsed time from `createdAt` to `completedAt`. For in-progress batch scrapes, it is the elapsed time from `createdAt` to now.',
      ),
    ),
    next: v.pipe(
      v.nullable(v.string()),
      v.description(
        'The URL to retrieve the next 10MB of data. Returned if the batch scrape is not completed or if the response is larger than 10MB.',
      ),
    ),
    data: v.pipe(
      v.array(
        v.partial(
          v.object({
            markdown: v.string(),
            pages: v.pipe(
              v.nullable(
                v.array(
                  v.partial(
                    v.object({
                      pageNumber: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('1-based physical PDF page number.'),
                      ),
                      markdown: v.string(),
                    }),
                  ),
                ),
              ),
              v.description(
                'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
              ),
            ),
            blocks: v.pipe(
              v.nullable(
                v.array(
                  v.partial(
                    v.object({
                      pageNumber: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description('1-based physical PDF page number.'),
                      ),
                      width: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                        ),
                      ),
                      height: v.pipe(
                        v.nullable(v.number()),
                        v.description(
                          'Page render height in px. Null for pages that never rendered.',
                        ),
                      ),
                      status: v.pipe(
                        v.string(),
                        v.description('Page-level rollup: ok | partial | failed.'),
                      ),
                      items: v.array(
                        v.partial(
                          v.object({
                            id: v.pipe(
                              v.string(),
                              v.description(
                                'Stable within a response: p<page>.b<index in reading order>.',
                              ),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                              ),
                            ),
                            label: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Raw layout-model label, passthrough for forward compatibility.',
                              ),
                            ),
                            bbox: v.pipe(
                              v.nullable(v.pipe(v.array(v.number()), v.length(4))),
                              v.description(
                                '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                              ),
                            ),
                            content: v.pipe(
                              v.string(),
                              v.description(
                                'Markdown fragment this block contributed to the document markdown.',
                              ),
                            ),
                            markdownSpan: v.pipe(
                              v.nullable(
                                v.pipe(v.array(v.pipe(v.number(), v.integer())), v.length(2)),
                              ),
                              v.description(
                                "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                              ),
                            ),
                            readingOrder: v.pipe(v.number(), v.integer()),
                            source: v.pipe(
                              v.nullable(v.string()),
                              v.description(
                                'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                              ),
                            ),
                            confidence: v.partial(
                              v.object({
                                layout: v.pipe(
                                  v.nullable(v.number()),
                                  v.description(
                                    'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                                  ),
                                ),
                                ocr: v.pipe(
                                  v.nullable(v.number()),
                                  v.description(
                                    'Text confidence when the source path provides one; null otherwise.',
                                  ),
                                ),
                              }),
                            ),
                          }),
                        ),
                      ),
                    }),
                  ),
                ),
              ),
              v.description(
                'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
              ),
            ),
            html: v.pipe(
              v.nullable(v.string()),
              v.description('HTML version of the content on page if `includeHtml`  is true'),
            ),
            rawHtml: v.pipe(
              v.nullable(v.string()),
              v.description('Raw HTML content of the page if `includeRawHtml`  is true'),
            ),
            rawBase64: v.pipe(
              v.nullable(v.string()),
              v.description(
                'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
              ),
            ),
            links: v.pipe(
              v.array(v.string()),
              v.description('List of links on the page if `includeLinks` is true'),
            ),
            screenshot: v.pipe(
              v.nullable(v.string()),
              v.description('Screenshot of the page if `includeScreenshot` is true'),
            ),
            metadata: v.partial(
              v.object({
                title: v.pipe(
                  v.union([v.string(), v.array(v.string())]),
                  v.description(
                    'Title extracted from the page, can be a string or array of strings',
                  ),
                ),
                description: v.pipe(
                  v.union([v.string(), v.array(v.string())]),
                  v.description(
                    'Description extracted from the page, can be a string or array of strings',
                  ),
                ),
                language: v.pipe(
                  v.nullable(v.union([v.string(), v.array(v.string())])),
                  v.description(
                    'Language extracted from the page, can be a string or array of strings',
                  ),
                ),
                sourceURL: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description(
                    "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                  ),
                ),
                url: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description(
                    'The final URL of the page after all redirects have been followed.',
                  ),
                ),
                keywords: v.pipe(
                  v.union([v.string(), v.array(v.string())]),
                  v.description(
                    'Keywords extracted from the page, can be a string or array of strings',
                  ),
                ),
                ogLocaleAlternate: v.pipe(
                  v.array(v.string()),
                  v.description('Alternative locales for the page'),
                ),
                '<any other metadata> ': v.string(),
                statusCode: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The status code of the page'),
                ),
                numPages: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                  ),
                ),
                totalPages: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                  ),
                ),
                error: v.pipe(
                  v.nullable(v.string()),
                  v.description('The error message of the page'),
                ),
                concurrencyLimited: v.pipe(
                  v.boolean(),
                  v.description('Whether this scrape was throttled due to team concurrency limits'),
                ),
                concurrencyQueueDurationMs: v.pipe(
                  v.number(),
                  v.description(
                    'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
                  ),
                ),
              }),
            ),
          }),
        ),
      ),
      v.description('The data of the batch scrape.'),
    ),
  }),
)

export type BatchScrapeStatusResponseObj = v.InferOutput<typeof BatchScrapeStatusResponseObjSchema>

export const CrawlResponseSchema = v.partial(
  v.object({ success: v.boolean(), id: v.string(), url: v.pipe(v.string(), v.url()) }),
)

export type CrawlResponse = v.InferOutput<typeof CrawlResponseSchema>

export const BatchScrapeResponseObjSchema = v.partial(
  v.object({
    success: v.boolean(),
    id: v.string(),
    url: v.pipe(v.string(), v.url()),
    invalidURLs: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
      ),
    ),
  }),
)

export type BatchScrapeResponseObj = v.InferOutput<typeof BatchScrapeResponseObjSchema>

export const MapResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    links: v.array(
      v.object({
        url: v.pipe(v.string(), v.url()),
        title: v.optional(
          v.pipe(v.string(), v.description('The title of the page, if available.')),
        ),
        description: v.optional(
          v.pipe(v.string(), v.description('A description of the page, if available.')),
        ),
      }),
    ),
  }),
)

export type MapResponse = v.InferOutput<typeof MapResponseSchema>

export const ExtractResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    id: v.string(),
    invalidURLs: v.pipe(
      v.nullable(v.array(v.string())),
      v.description(
        'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
      ),
    ),
  }),
)

export type ExtractResponse = v.InferOutput<typeof ExtractResponseSchema>

export const ExtractStatusResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    data: v.object({}),
    status: v.pipe(
      v.picklist(['completed', 'processing', 'failed', 'cancelled']),
      v.description('The current status of the extract job'),
    ),
    expiresAt: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    tokensUsed: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description(
        'The number of tokens used by the extract job. Only available if the job is completed.',
      ),
    ),
  }),
)

export type ExtractStatusResponse = v.InferOutput<typeof ExtractStatusResponseSchema>

export const SearchFeedbackRequestSchema = v.pipe(
  v.object({
    rating: v.picklist(['good', 'partial', 'bad']),
    valuableSources: v.optional(
      v.pipe(
        v.array(
          v.object({
            url: v.pipe(v.string(), v.url()),
            reason: v.optional(v.pipe(v.string(), v.maxCodePoints(1000))),
          }),
        ),
        v.maxLength(50),
      ),
    ),
    missingContent: v.optional(
      v.pipe(
        v.array(
          v.object({
            topic: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
            description: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
          }),
        ),
        v.maxLength(20),
      ),
    ),
    querySuggestions: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
    origin: v.optional(v.string(), 'api'),
    integration: v.optional(v.nullable(v.string())),
  }),
  v.description(
    "For 'good', include valuableSources. For 'partial', include valuableSources or missingContent. For 'bad', include missingContent or querySuggestions.",
  ),
)

export type SearchFeedbackRequest = v.InferOutput<typeof SearchFeedbackRequestSchema>

export const SupportAskRequestSchema = v.looseObject({
  question: v.pipe(
    v.string(),
    v.description('Question or issue for the support agent to diagnose.'),
  ),
  rationale: v.optional(
    v.pipe(
      v.string(),
      v.description('Optional context about what the end user is trying to accomplish.'),
    ),
  ),
})

export type SupportAskRequest = v.InferOutput<typeof SupportAskRequestSchema>

export const SupportAskResponseSchema = v.partial(
  v.object({
    answer: v.pipe(v.string(), v.description('Diagnosis and recommended fix.')),
    confidence: v.picklist(['high', 'medium', 'low']),
    fixParameters: v.pipe(
      v.nullable(v.any()),
      v.description('Machine-readable API parameters that may fix the issue.'),
    ),
    validation: v.pipe(
      v.nullable(v.any()),
      v.description('Validation result when the support agent tested or attempted a fix.'),
    ),
    feedback: v.pipe(
      v.nullable(v.any()),
      v.description('Present when the support agent is blocked or needs more information.'),
    ),
    durationMs: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Total support-agent execution time in milliseconds.'),
    ),
  }),
)

export type SupportAskResponse = v.InferOutput<typeof SupportAskResponseSchema>

export const SupportProxyErrorResponseSchema = v.partial(
  v.object({ error: v.pipe(v.string(), v.description('Support proxy or upstream error code.')) }),
)

export type SupportProxyErrorResponse = v.InferOutput<typeof SupportProxyErrorResponseSchema>

export const ResearchIdMapSchema = v.pipe(
  v.record(v.string(), v.array(v.string())),
  v.description('Source identifiers grouped by namespace.'),
  v.metadata({ examples: [{ arxiv: ['2105.05233'] }] }),
)

export type ResearchIdMap = v.InferOutput<typeof ResearchIdMapSchema>

export const ResearchPaperSignalsSchema = v.object({
  structural: v.pipe(v.number(), v.description('Raw structural graph signal.')),
  semantic: v.pipe(v.number(), v.description('Semantic score from the intent search.')),
  articleRank: v.pipe(v.number(), v.description('Structural expansion article-rank score.')),
  seedOverlap: v.pipe(
    v.pipe(v.number(), v.integer(), v.minValue(0)),
    v.description('Number of distinct seeds connected to this candidate.'),
  ),
})

export type ResearchPaperSignals = v.InferOutput<typeof ResearchPaperSignalsSchema>

export const ResearchPaperResultSchema = v.object({
  paperId: v.pipe(
    v.string(),
    v.description('Canonical paper id, or web:<url> for SERP-discovered display results.'),
  ),
  primaryId: v.pipe(
    v.string(),
    v.description(
      'Preferred cite/fetch id such as arxiv:<id>, pmid:<id>, pmcid:<id>, or doi:<id>.',
    ),
  ),
  ids: v.optional(ResearchIdMapSchema),
  title: v.string(),
  abstract: v.string(),
  score: v.number(),
  signals: v.optional(ResearchPaperSignalsSchema),
})

export type ResearchPaperResult = v.InferOutput<typeof ResearchPaperResultSchema>

export const ResearchPaperMetadataSchema = v.object({
  paperId: v.pipe(v.string(), v.description('Canonical paper id.')),
  ids: v.optional(ResearchIdMapSchema),
  title: v.string(),
  abstract: v.string(),
  authors: v.optional(v.pipe(v.string(), v.description('Comma-joined author names.'))),
  categories: v.optional(v.pipe(v.array(v.string()), v.description('Paper categories.'))),
  createdDate: v.optional(v.pipe(v.string(), v.description('Original creation date string.'))),
  updateDate: v.optional(v.pipe(v.string(), v.description('Last-updated date string.'))),
})

export type ResearchPaperMetadata = v.InferOutput<typeof ResearchPaperMetadataSchema>

export const ResearchPassageSchema = v.object({
  text: v.pipe(v.string(), v.description('In-body passage text. May include markdown tables.')),
  score: v.pipe(v.number(), v.description('Dense similarity score for the passage.')),
})

export type ResearchPassage = v.InferOutput<typeof ResearchPassageSchema>

export const ResearchSearchPapersResponseSchema = v.object({
  success: v.boolean(),
  results: v.array(ResearchPaperResultSchema),
})

export type ResearchSearchPapersResponse = v.InferOutput<typeof ResearchSearchPapersResponseSchema>

export const ResearchPaperMetadataResponseSchema = v.object({
  success: v.boolean(),
  paper: ResearchPaperMetadataSchema,
})

export type ResearchPaperMetadataResponse = v.InferOutput<
  typeof ResearchPaperMetadataResponseSchema
>

export const ResearchReadPaperResponseSchema = v.object({
  success: v.boolean(),
  paper: ResearchPaperMetadataSchema,
  paperId: v.string(),
  query: v.string(),
  passages: v.array(ResearchPassageSchema),
})

export type ResearchReadPaperResponse = v.InferOutput<typeof ResearchReadPaperResponseSchema>

export const ResearchSimilarPapersResponseSchema = v.object({
  success: v.boolean(),
  results: v.array(ResearchPaperResultSchema),
  poolSize: v.pipe(v.number(), v.integer(), v.minValue(0)),
  truncated: v.boolean(),
  note: v.optional(v.nullable(v.string())),
})

export type ResearchSimilarPapersResponse = v.InferOutput<
  typeof ResearchSimilarPapersResponseSchema
>

export const DeveloperSearchResultSchema = v.partial(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Stable result id, such as `issue:owner/repo#123`. The prefix is the result kind.',
      ),
      v.metadata({ examples: ['issue:firecrawl/firecrawl#1234'] }),
    ),
    url: v.pipe(v.string(), v.url()),
    title: v.pipe(
      v.string(),
      v.description(
        'Frequently absent on `doc` results, where the source page carries no usable title. Fall back to `url`.',
      ),
    ),
    passages: v.pipe(
      v.array(
        v.partial(
          v.object({
            text: v.string(),
            citation_url: v.pipe(
              v.pipe(v.string(), v.url()),
              v.description('URL to cite for this passage.'),
            ),
            truncated: v.pipe(
              v.boolean(),
              v.description('Present and true when `text` omits bytes from the full passage.'),
            ),
            served_span: v.pipe(
              v.object({
                start: v.pipe(v.number(), v.integer(), v.minValue(0)),
                end: v.pipe(v.number(), v.integer(), v.minValue(0)),
              }),
              v.description(
                'Byte offsets of `text` within the full passage when it is one contiguous span. Absent for table context assembled from separate rows.',
              ),
            ),
            full_tokens_est: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(0)),
              v.description('Approximate token count of the full passage.'),
            ),
          }),
        ),
      ),
      v.description('Matched passages in markdown, so tables and code blocks survive.'),
    ),
    license: v.pipe(
      v.string(),
      v.description(
        'SPDX license id, verbatim, including `NOASSERTION`. Absent when the license is not known.',
      ),
      v.metadata({ examples: ['MIT'] }),
    ),
  }),
)

export type DeveloperSearchResult = v.InferOutput<typeof DeveloperSearchResultSchema>

export const DeveloperSearchResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    results: v.array(DeveloperSearchResultSchema),
    coverage: v.pipe(
      v.partial(
        v.object({
          doc: v.picklist(['ok', 'degraded', 'unavailable', 'skipped']),
          issue: v.picklist(['ok', 'degraded', 'unavailable', 'skipped']),
          pull_request: v.picklist(['ok', 'degraded', 'unavailable', 'skipped']),
          readme: v.picklist(['ok', 'degraded', 'unavailable', 'skipped']),
        }),
      ),
      v.description(
        'Outcome for each result type. Check this when an expected result type is missing: `skipped` means your `types` value did not ask for that type, while `degraded` or `unavailable` means the gap came from the index or from a filter, not from the query. A repository filter is one such cause — see [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
      ),
    ),
    reranked: v.pipe(
      v.boolean(),
      v.description('Whether the ranked list went through the reranking stage.'),
    ),
    repos: v.pipe(
      v.array(
        v.partial(
          v.object({
            repo: v.string(),
            indexed: v.boolean(),
            types: v.pipe(
              v.partial(
                v.object({ issue: v.boolean(), pullRequest: v.boolean(), readme: v.boolean() }),
              ),
              v.description(
                'Which result types are indexed for this repository: `issue`, `pullRequest`, and `readme`.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'Present only when `repos` was sent. Echoes each slug with whether it is indexed, plus a per-type breakdown under `types`.',
      ),
      v.metadata({
        examples: [
          [
            {
              repo: 'firecrawl/firecrawl',
              indexed: true,
              types: { issue: true, pullRequest: true, readme: true },
            },
          ],
        ],
      }),
    ),
    sources: v.pipe(
      v.array(v.partial(v.object({ source: v.string(), indexed: v.boolean() }))),
      v.description(
        'Present only when `sources` was sent. Reports each id exactly as requested along with whether it is indexed. `indexed: true` means the source has a published generation, so documentation evidence from it may appear; `indexed: false` means nothing from that id can match, which distinguishes an id that is not in the index from a query that simply found nothing.',
      ),
      v.metadata({
        examples: [
          [
            { source: 'some-docs-site', indexed: true },
            { source: 'unknown-docs-site', indexed: false },
          ],
        ],
      }),
    ),
  }),
)

export type DeveloperSearchResponse = v.InferOutput<typeof DeveloperSearchResponseSchema>

export const GovSearchResponseSchema = v.partial(
  v.object({
    success: v.boolean(),
    data: v.partial(
      v.object({
        web: v.array(
          v.partial(
            v.object({
              url: v.pipe(v.string(), v.url()),
              title: v.string(),
              description: v.pipe(
                v.string(),
                v.description('Matched snippet from the source document.'),
              ),
              position: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('1-based rank in the result list.'),
              ),
            }),
          ),
        ),
      }),
    ),
  }),
)

export type GovSearchResponse = v.InferOutput<typeof GovSearchResponseSchema>

export const EndpointFeedbackRequestSchema = v.intersect([
  SearchFeedbackRequestSchema,
  v.pipe(
    v.object({
      endpoint: v.picklist(['search', 'scrape', 'parse', 'map']),
      jobId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      issues: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9_-]*$/), v.maxCodePoints(80))),
          v.maxLength(20),
        ),
      ),
      tags: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.regex(/^[a-z0-9][a-z0-9_-]*$/), v.maxCodePoints(80))),
          v.maxLength(20),
        ),
      ),
      note: v.optional(v.pipe(v.string(), v.maxCodePoints(4000))),
      url: v.optional(v.pipe(v.string(), v.url())),
      pageNumbers: v.optional(
        v.pipe(v.array(v.pipe(v.number(), v.integer(), v.minValue(1))), v.maxLength(100)),
      ),
      metadata: v.optional(
        v.pipe(
          v.any(),
          v.description(
            'Small endpoint-specific metadata object. Must be 8KB or smaller; do not include full endpoint results.',
          ),
        ),
      ),
      missingContent: v.optional(
        v.pipe(
          v.array(
            v.object({
              topic: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(200)),
              description: v.optional(v.pipe(v.string(), v.maxCodePoints(2000))),
            }),
          ),
          v.maxLength(50),
        ),
      ),
    }),
    v.description(
      'Submit feedback for a v2 job. Include at least one substantive signal such as issues, note, valuableSources, missingContent, querySuggestions, url, or pageNumbers.',
    ),
  ),
])

export type EndpointFeedbackRequest = v.InferOutput<typeof EndpointFeedbackRequestSchema>

export const FeedbackResponseSchema = v.object({
  success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
  feedbackId: v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
  creditsRefunded: v.number(),
  alreadySubmitted: v.optional(v.boolean()),
  dailyCapReached: v.optional(v.boolean()),
  creditsRefundedToday: v.optional(v.number()),
  dailyRefundCap: v.optional(v.number()),
  warning: v.optional(v.string()),
})

export type FeedbackResponse = v.InferOutput<typeof FeedbackResponseSchema>

export const FeedbackErrorResponseSchema = v.object({
  success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
  error: v.string(),
  feedbackErrorCode: v.optional(v.string()),
  details: v.optional(v.array(v.object({}))),
})

export type FeedbackErrorResponse = v.InferOutput<typeof FeedbackErrorResponseSchema>

export const AgentPendingApprovalSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.description('Send this as `approvalId`.')),
      kind: v.pipe(
        v.picklist(['calls', 'terms']),
        v.description(
          '`calls`: paid provider calls held back by `requireApproval`. `terms`: providers whose data terms need accepting (`onTermsRequired: "ask"`). Absent on items written before terms offers existed, which are `calls`.',
        ),
      ),
      reason: v.pipe(v.string(), v.description('Why the agent wants to make these calls.')),
      calls: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('Pass in `exchange.approve.callIds` to approve only some calls.'),
              ),
              provider: v.string(),
              capability: v.string(),
              input: v.pipe(v.object({}), v.description('The options the call would run with.')),
              more: v.pipe(
                v.array(v.object({})),
                v.description('Further inputs the same call would run with.'),
              ),
              creditsEstimate: v.pipe(
                v.nullable(v.number()),
                v.description('Estimated credits, or null when unknown.'),
              ),
            }),
          ),
        ),
        v.description('The paid calls waiting for approval. Empty on a `terms` approval.'),
      ),
      terms: v.pipe(
        v.array(
          v.partial(
            v.object({
              provider: v.string(),
              name: v.string(),
              capability: v.string(),
              adds: v.pipe(v.string(), v.description('What the provider would add.')),
              version: v.pipe(v.string(), v.description('The terms version.')),
              digest: v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Null when the catalog published no digest; `terms/show` returns it.',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description('Where a person accepts the terms in the dashboard.'),
              ),
            }),
          ),
        ),
        v.description('On a `terms` approval, the providers whose terms need accepting.'),
      ),
      resolution: v.pipe(
        v.nullable(
          v.partial(
            v.object({
              approved: v.boolean(),
              callIds: v.array(v.string()),
              always: v.boolean(),
              byRunId: v.string(),
            }),
          ),
        ),
        v.description('Null until a later turn answers the approval.'),
      ),
    }),
  ),
  v.description(
    'What the turn stopped to ask. Answer it on the next turn of the thread with `exchange.approve` or `exchange.decline`.',
  ),
)

export type AgentPendingApproval = v.InferOutput<typeof AgentPendingApprovalSchema>

export const AgentExchangeSummarySchema = v.pipe(
  v.partial(
    v.object({
      enabled: v.boolean(),
      toolkits: v.pipe(
        v.array(v.string()),
        v.description('Pinned providers. Empty or absent means every provider the team can use.'),
      ),
      requireApproval: v.boolean(),
      onTermsRequired: v.picklist(['skip', 'ask']),
      paidCalls: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Paid provider calls the run made.'),
      ),
      creditsUsed: v.pipe(
        v.nullable(v.number()),
        v.description('Credits the provider calls used, or null when unknown.'),
      ),
      skippedProviders: v.pipe(
        v.array(
          v.partial(
            v.object({
              provider: v.string(),
              name: v.string(),
              capability: v.string(),
              adds: v.pipe(v.string(), v.description('What the provider would have added.')),
              reason: v.literal('terms_required'),
              version: v.pipe(v.string(), v.description('The terms version.')),
              termsUrl: v.pipe(
                v.string(),
                v.description('Where a person accepts the terms in the dashboard.'),
              ),
            }),
          ),
        ),
        v.description(
          'Providers that would have helped but need data terms your team has not accepted. Any `onTermsRequired` mode.',
        ),
      ),
      requiresAction: v.pipe(
        v.partial(
          v.object({
            type: v.literal('accept_terms'),
            approvalId: v.pipe(
              v.string(),
              v.description('The `terms` `pendingApproval` to answer once the terms are accepted.'),
            ),
            providers: v.array(
              v.partial(
                v.object({
                  provider: v.string(),
                  name: v.string(),
                  capability: v.string(),
                  adds: v.string(),
                  version: v.string(),
                  digest: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Null when the catalog published no digest; `terms/show` returns it.',
                    ),
                  ),
                  url: v.string(),
                  show: v.pipe(
                    v.object({}),
                    v.description(
                      'The `terms/show` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
                    ),
                  ),
                  accept: v.pipe(
                    v.object({}),
                    v.description(
                      'The `terms/accept` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
                    ),
                  ),
                }),
              ),
            ),
          }),
        ),
        v.description(
          '`onTermsRequired: "ask"` only, when a terms offer ended the turn: the calls to view and accept each provider\'s terms. Nothing here runs for you, and `terms/accept` must only be called after your user explicitly agrees.',
        ),
      ),
    }),
  ),
  v.description(
    'What the run did with Alexandria. `toolkits` and `requireApproval` are what the run resolved to after thread inheritance.',
  ),
)

export type AgentExchangeSummary = v.InferOutput<typeof AgentExchangeSummarySchema>

export const MonitorIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getMonitorHandler = defineHandler({
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: MonitorListResponseSchema,
})

export const postMonitorHandler = defineHandler({
  json: MonitorCreateRequestSchema,
  response: MonitorResponseSchema,
})

export const getMonitorMonitorIdHandler = defineHandler({
  param: v.object({
    monitorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: MonitorResponseSchema,
})

export const deleteMonitorMonitorIdHandler = defineHandler({
  param: v.object({
    monitorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: SuccessResponseSchema,
})

export const patchMonitorMonitorIdHandler = defineHandler({
  param: v.object({
    monitorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: MonitorUpdateRequestSchema,
  response: MonitorResponseSchema,
})

export const postMonitorMonitorIdRunHandler = defineHandler({
  param: v.object({
    monitorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: MonitorRunResponseSchema,
})

export const getMonitorMonitorIdChecksHandler = defineHandler({
  param: v.object({
    monitorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    offset: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    status: v.optional(
      v.picklist([
        'queued',
        'running',
        'completed',
        'failed',
        'partial',
        'skipped_overlap',
        'skipped_no_credits',
      ]),
    ),
  }),
  response: MonitorCheckListResponseSchema,
})

export const getMonitorMonitorIdChecksCheckIdHandler = defineHandler({
  param: v.object({
    monitorId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    checkId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.object({
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '25',
      ),
      v.metadata({ default: 25 }),
    ),
    skip: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    status: v.optional(v.picklist(['same', 'new', 'changed', 'removed', 'error'])),
  }),
  response: MonitorCheckDetailResponseSchema,
})

export const postScrapeHandler = defineHandler({
  json: v.intersect([
    v.object({ url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to scrape')) }),
    ScrapeOptionsSchema,
    v.object({
      zeroDataRetention: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
        ),
      ),
    }),
    v.object({
      alexandria: v.optional(
        v.pipe(
          v.union([
            AlexandriaCallSchema,
            v.pipe(v.array(AlexandriaCallSchema), v.minLength(1), v.maxLength(10)),
          ]),
          v.description(
            'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
          ),
        ),
      ),
      domainTools: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
        ),
      ),
      toolDetail: v.optional(
        v.pipe(
          v.picklist(['compact', 'summary', 'full']),
          v.description(
            'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
          ),
        ),
      ),
    }),
  ]),
  response: v.union([ScrapeResponseSchema, AlexandriaScrapeResponseSchema]),
})

export const postScrapeJobIdInteractHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: v.object({
    code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
      v.description('Code to execute in the scrape-bound browser sandbox'),
    ),
    language: v.pipe(
      v.optional(v.picklist(['python', 'node', 'bash']), 'node'),
      v.description(
        'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
      ),
    ),
    timeout: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)), 30),
      v.description('Execution timeout in seconds'),
    ),
    origin: v.optional(
      v.pipe(v.string(), v.description('Optional origin label used for execution telemetry')),
    ),
  }),
  response: v.partial(
    v.object({
      success: v.boolean(),
      cdpUrl: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
        ),
      ),
      liveViewUrl: v.pipe(
        v.nullable(v.string()),
        v.description('Read-only live view URL for the browser session'),
      ),
      interactiveLiveViewUrl: v.pipe(
        v.nullable(v.string()),
        v.description('Interactive live view URL (viewers can control the browser)'),
      ),
      output: v.pipe(
        v.nullable(v.string()),
        v.description("AI agent's final response (only present when using prompt)"),
      ),
      stdout: v.pipe(
        v.nullable(v.string()),
        v.description('Standard output from the code execution'),
      ),
      result: v.pipe(v.nullable(v.string()), v.description('Standard output (alias for stdout)')),
      stderr: v.pipe(
        v.nullable(v.string()),
        v.description('Standard error output from the code execution'),
      ),
      exitCode: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Exit code of the executed process'),
      ),
      killed: v.pipe(v.boolean(), v.description('Whether the process was killed due to timeout')),
      error: v.pipe(
        v.nullable(v.string()),
        v.description('Error message if the code raised an exception'),
      ),
    }),
  ),
})

export const deleteScrapeJobIdInteractHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getScrapeJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ScrapeResponseSchema,
})

export const postParseHandler = defineHandler({
  form: v.object({
    file: v.pipe(
      v.file(),
      v.description(
        'The file bytes to parse. Supported extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm, .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv.',
      ),
    ),
    options: v.optional(
      v.pipe(
        v.object({
          formats: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.union([
                    v.object({ type: v.literal('markdown') }),
                    v.object({ type: v.literal('summary') }),
                    v.object({ type: v.literal('html') }),
                    v.object({ type: v.literal('rawHtml') }),
                    v.object({ type: v.literal('links') }),
                    v.object({ type: v.literal('images') }),
                    v.object({
                      type: v.literal('json'),
                      schema: v.optional(
                        v.pipe(
                          v.object({}),
                          v.description(
                            'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
                          ),
                        ),
                      ),
                      prompt: v.optional(
                        v.pipe(v.string(), v.description('The prompt to use for the JSON output')),
                      ),
                    }),
                  ]),
                ),
              ),
              v.description(
                'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
              ),
            ),
          ),
          onlyMainContent: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Only return the main content of the page excluding headers, navs, footers, etc.',
            ),
          ),
          includeTags: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('Tags to include in the output.'),
            ),
          ),
          excludeTags: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
              v.description('Tags to exclude from the output.'),
            ),
          ),
          headers: v.optional(
            v.pipe(
              v.object({}),
              v.description('Headers to send when additional network requests are required.'),
            ),
          ),
          timeout: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', maximum: 300000 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.maxValue(300000),
              ),
              '30000',
            ),
            v.description(
              'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
            ),
            v.metadata({ default: 30000 }),
          ),
          parsers: v.optional(
            v.pipe(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(
                  v.union([
                    v.strictObject({
                      type: v.literal('pdf'),
                      mode: v.pipe(
                        v.optional(v.picklist(['fast', 'auto', 'ocr']), 'auto'),
                        v.description(
                          'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
                        ),
                      ),
                      maxPages: v.optional(
                        v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(1),
                            v.maxValue(10000),
                          ),
                          v.description('Maximum number of pages to parse from the PDF.'),
                        ),
                      ),
                      pages: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description(
                          'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                        ),
                      ),
                      blocks: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description(
                          'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                        ),
                      ),
                      pageMarkers: v.pipe(
                        v.optional(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          'false',
                        ),
                        v.description(
                          'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                        ),
                      ),
                    }),
                  ]),
                ),
              ),
              v.description(
                'Controls file parser behavior when relevant (for example PDF parser mode).',
              ),
            ),
          ),
          skipTlsVerification: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('Skip TLS certificate verification when making requests.'),
          ),
          removeBase64Images: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description(
              'Remove base64-encoded images from output and keep alt text placeholders.',
            ),
          ),
          blockAds: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'true',
            ),
            v.description('Enable ad and cookie popup blocking.'),
          ),
          checkPromptInjection: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
            ),
          ),
          redactPII: v.pipe(
            v.optional(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.pipe(
                  v.strictObject({
                    mode: v.pipe(
                      v.optional(v.picklist(['accurate', 'aggressive', 'fast']), 'accurate'),
                      v.description(
                        'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
                      ),
                    ),
                    entities: v.optional(
                      v.pipe(
                        v.pipe(
                          v.unknown(),
                          v.transform((input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          ),
                          v.array(RedactPIIEntitySchema),
                        ),
                        v.description(
                          'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
                        ),
                      ),
                    ),
                    replaceStyle: v.pipe(
                      v.optional(v.picklist(['tag', 'mask', 'remove']), 'tag'),
                      v.description(
                        '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
                      ),
                    ),
                  }),
                  v.description('Tuning options for PII redaction.'),
                ),
              ]),
              'false',
            ),
            v.description(
              'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
            ),
          ),
          proxy: v.optional(
            v.pipe(
              v.picklist(['basic', 'auto']),
              v.description(
                'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
              ),
            ),
          ),
          origin: v.pipe(
            v.optional(v.string(), 'api'),
            v.description('Origin identifier for analytics and logging.'),
          ),
          integration: v.optional(
            v.pipe(v.nullable(v.string()), v.description('Optional integration identifier.')),
          ),
          auditMetadata: v.optional(AuditMetadataSchema),
          zeroDataRetention: v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
              'false',
            ),
            v.description(
              'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
            ),
          ),
        }),
        v.description('Optional parse options sent as JSON in the multipart `options` field.'),
      ),
    ),
  }),
  response: ScrapeResponseSchema,
})

export const getParseFormatsHandler = defineHandler({
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      data: v.partial(
        v.object({
          formats: v.array(
            v.partial(
              v.object({
                format: v.pipe(
                  v.string(),
                  v.description(
                    'Short name of the format, the canonical extension without the dot.',
                  ),
                  v.metadata({ examples: ['docx'] }),
                ),
                kind: v.pipe(
                  v.picklist(['document', 'image']),
                  v.description("Whether the format is parsed as a document or OCR'd as an image."),
                  v.metadata({ examples: ['document'] }),
                ),
                extensions: v.pipe(
                  v.array(v.string()),
                  v.description('File extensions accepted for this format, canonical first.'),
                  v.metadata({ examples: [['.docx']] }),
                ),
                mimeTypes: v.pipe(
                  v.array(v.string()),
                  v.description('MIME types accepted for this format.'),
                  v.metadata({
                    examples: [
                      ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
                    ],
                  }),
                ),
                available: v.pipe(
                  v.boolean(),
                  v.description(
                    'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                  ),
                  v.metadata({ examples: [true] }),
                ),
              }),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const postBatchScrapeHandler = defineHandler({
  json: v.intersect([
    v.object({
      urls: v.array(v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to scrape'))),
      webhook: v.optional(
        v.pipe(
          v.object({
            url: v.pipe(
              v.string(),
              v.description(
                'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
              ),
            ),
            headers: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Headers to send to the webhook URL.'),
              ),
            ),
            metadata: v.optional(
              v.pipe(
                v.any(),
                v.description(
                  'Custom metadata that will be included in all webhook payloads for this crawl',
                ),
              ),
            ),
            events: v.optional(
              v.pipe(
                v.array(v.picklist(['completed', 'page', 'failed', 'started'])),
                v.description(
                  'Type of events that should be sent to the webhook URL. (default: all)',
                ),
              ),
            ),
          }),
          v.description('A webhook specification object.'),
        ),
      ),
      maxConcurrency: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
          ),
        ),
      ),
      ignoreInvalidURLs: v.pipe(
        v.optional(v.boolean(), true),
        v.description(
          'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
        ),
      ),
    }),
    ScrapeOptionsSchema,
    v.object({
      zeroDataRetention: v.pipe(
        v.optional(v.boolean(), false),
        v.description(
          'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
        ),
      ),
    }),
  ]),
  response: BatchScrapeResponseObjSchema,
})

export const getBatchScrapeIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: BatchScrapeStatusResponseObjSchema,
})

export const deleteBatchScrapeIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({ status: v.pipe(v.literal('cancelled'), v.metadata({ examples: ['cancelled'] })) }),
  ),
})

export const getBatchScrapeIdErrorsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CrawlErrorsResponseObjSchema,
})

export const getCrawlIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CrawlStatusResponseObjSchema,
})

export const deleteCrawlIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({ status: v.pipe(v.literal('cancelled'), v.metadata({ examples: ['cancelled'] })) }),
  ),
})

export const getCrawlIdErrorsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: CrawlErrorsResponseObjSchema,
})

export const postCrawlHandler = defineHandler({
  json: v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The base URL to start crawling from')),
    prompt: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
        ),
      ),
    ),
    excludePaths: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(2000))), v.maxLength(1000)),
        v.description(
          'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
        ),
      ),
    ),
    includePaths: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(2000))), v.maxLength(1000)),
        v.description(
          'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
        ),
      ),
    ),
    maxDiscoveryDepth: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
        ),
      ),
    ),
    sitemap: v.pipe(
      v.optional(v.picklist(['skip', 'include', 'only']), 'include'),
      v.description(
        "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
      ),
    ),
    ignoreQueryParameters: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Do not re-scrape the same path with different (or none) query parameters'),
    ),
    regexOnFullURL: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
      ),
    ),
    limit: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 10000),
      v.description('Maximum number of pages to crawl. Default limit is 10000.'),
    ),
    crawlEntireDomain: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
      ),
    ),
    allowExternalLinks: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
      ),
    ),
    allowSubdomains: v.pipe(
      v.optional(v.boolean(), false),
      v.description('Allows the crawler to follow links to subdomains of the main domain.'),
    ),
    ignoreRobotsTxt: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
      ),
    ),
    robotsUserAgent: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
        ),
      ),
    ),
    delay: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
        ),
      ),
    ),
    maxConcurrency: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description(
          "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
        ),
      ),
    ),
    webhook: v.optional(
      v.pipe(
        v.object({
          url: v.pipe(
            v.string(),
            v.description(
              'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
            ),
          ),
          headers: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('Headers to send to the webhook URL.'),
            ),
          ),
          metadata: v.optional(
            v.pipe(
              v.any(),
              v.description(
                'Custom metadata that will be included in all webhook payloads for this crawl',
              ),
            ),
          ),
          events: v.optional(
            v.pipe(
              v.array(v.picklist(['completed', 'page', 'failed', 'started'])),
              v.description(
                'Type of events that should be sent to the webhook URL. (default: all)',
              ),
            ),
          ),
        }),
        v.description('A webhook specification object.'),
      ),
    ),
    scrapeOptions: v.optional(ScrapeOptionsSchema),
    zeroDataRetention: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
      ),
    ),
  }),
  response: CrawlResponseSchema,
})

export const postCrawlParamsPreviewHandler = defineHandler({
  json: v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to crawl')),
    prompt: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10000)),
      v.description('Natural language prompt describing what you want to crawl'),
    ),
  }),
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      data: v.partial(
        v.object({
          url: v.pipe(v.pipe(v.string(), v.url()), v.description('The URL to crawl')),
          includePaths: v.pipe(v.array(v.string()), v.description('URL patterns to include')),
          excludePaths: v.pipe(v.array(v.string()), v.description('URL patterns to exclude')),
          maxDepth: v.pipe(v.pipe(v.number(), v.integer()), v.description('Maximum crawl depth')),
          maxDiscoveryDepth: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum discovery depth'),
          ),
          crawlEntireDomain: v.pipe(
            v.boolean(),
            v.description('Whether to crawl the entire domain'),
          ),
          allowExternalLinks: v.pipe(v.boolean(), v.description('Whether to allow external links')),
          allowSubdomains: v.pipe(v.boolean(), v.description('Whether to allow subdomains')),
          sitemap: v.pipe(
            v.picklist(['skip', 'include']),
            v.description('Sitemap handling strategy'),
          ),
          ignoreQueryParameters: v.pipe(
            v.boolean(),
            v.description('Whether to ignore query parameters'),
          ),
          ignoreRobotsTxt: v.pipe(
            v.boolean(),
            v.description('Whether robots.txt rules are ignored'),
          ),
          robotsUserAgent: v.pipe(
            v.string(),
            v.description('Custom User-Agent string used for robots.txt evaluation'),
          ),
          deduplicateSimilarURLs: v.pipe(
            v.boolean(),
            v.description('Whether to deduplicate similar URLs'),
          ),
          delay: v.pipe(v.number(), v.description('Delay between requests in milliseconds')),
          limit: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum number of pages to crawl'),
          ),
        }),
      ),
    }),
  ),
})

export const getCrawlActiveHandler = defineHandler({
  response: v.pipe(
    v.looseObject({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      crawls: v.optional(
        v.array(
          v.pipe(
            v.looseObject({
              id: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                  ),
                ),
                v.description('The unique identifier of the crawl'),
              ),
              teamId: v.pipe(v.string(), v.description('The ID of the team that owns the crawl')),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('The origin URL of the crawl'),
              ),
              options: v.pipe(
                v.partial(v.object({ scrapeOptions: ScrapeOptionsSchema })),
                v.description('The crawler options used for this crawl'),
              ),
            }),
            v.check((input) => ['status'].every((key) => key in input)),
          ),
        ),
      ),
    }),
    v.check((input) => ['data'].every((key) => key in input)),
  ),
})

export const postMapHandler = defineHandler({
  json: v.object({
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The base URL to start crawling from')),
    search: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
        ),
      ),
    ),
    sitemap: v.pipe(
      v.optional(v.picklist(['skip', 'include', 'only']), 'include'),
      v.description(
        "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
      ),
    ),
    includeSubdomains: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Include subdomains of the website'),
    ),
    ignoreQueryParameters: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Do not return URLs with query parameters'),
    ),
    ignoreCache: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
      ),
    ),
    limit: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.maxValue(100000)), 5000),
      v.description('Maximum number of links to return'),
    ),
    timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Timeout in milliseconds. There is no timeout by default.'),
      ),
    ),
    location: v.optional(
      v.pipe(
        v.object({
          country: v.pipe(
            v.optional(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)), 'US'),
            v.description("ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')"),
          ),
          languages: v.optional(
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: ['en-US'] }))),
              v.description(
                'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
              ),
            ),
          ),
        }),
        v.description(
          "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
        ),
      ),
    ),
    auditMetadata: v.optional(AuditMetadataSchema),
    threatProtection: v.optional(ThreatProtectionOverrideSchema),
  }),
  response: MapResponseSchema,
})

export const postExtractHandler = defineHandler({
  json: v.object({
    urls: v.array(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URLs to extract data from. URLs should be in glob format.'),
      ),
    ),
    prompt: v.optional(v.pipe(v.string(), v.description('Prompt to guide the extraction process'))),
    schema: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
        ),
      ),
    ),
    enableWebSearch: v.pipe(
      v.optional(v.boolean(), false),
      v.description('When true, the extraction will use web search to find additional data'),
    ),
    ignoreSitemap: v.pipe(
      v.optional(v.boolean(), false),
      v.description('When true, sitemap.xml files will be ignored during website scanning'),
    ),
    includeSubdomains: v.pipe(
      v.optional(v.boolean(), true),
      v.description('When true, subdomains of the provided URLs will also be scanned'),
    ),
    showSources: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'When true, the sources used to extract the data will be included in the response as `sources` key',
      ),
    ),
    scrapeOptions: v.optional(ScrapeOptionsSchema),
    ignoreInvalidURLs: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
      ),
    ),
    threatProtection: v.optional(ThreatProtectionOverrideSchema),
  }),
  response: ExtractResponseSchema,
})

export const getExtractIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: ExtractStatusResponseSchema,
})

export const getAgentHandler = defineHandler({
  query: v.partial(
    v.object({
      before: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    }),
  ),
  response: v.partial(
    v.object({
      success: v.boolean(),
      agents: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            targetHint: v.pipe(
              v.string(),
              v.description("Short hint describing the run's target (first URL or prompt)"),
            ),
            origin: v.pipe(v.string(), v.description('Origin of the run (e.g. "api")')),
            integration: v.pipe(
              v.string(),
              v.description('Integration identifier, if the run was started with one'),
            ),
            settings: v.partial(
              v.object({ hidden: v.boolean(), starred: v.boolean(), label: v.string() }),
            ),
            status: v.picklist(['processing', 'completed', 'failed']),
            options: v.pipe(
              v.partial(
                v.object({
                  urls: v.array(v.pipe(v.string(), v.url())),
                  prompt: v.string(),
                  schema: v.object({}),
                  model: v.pipe(
                    v.picklist(['spark-2', 'spark-1-pro', 'spark-1-mini']),
                    v.description(
                      'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
                    ),
                  ),
                  effort: v.pipe(
                    v.picklist(['low', 'medium', 'high']),
                    v.description(
                      'Reasoning budget used for the agent run (only present for runs that set effort)',
                    ),
                  ),
                }),
              ),
              v.description('Options the run was started with'),
            ),
          }),
        ),
      ),
      next: v.pipe(
        v.string(),
        v.description('Absolute URL of the next page. Only present when more pages exist.'),
      ),
    }),
  ),
})

export const postAgentHandler = defineHandler({
  json: v.object({
    urls: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.url())),
        v.description('Optional list of URLs to constrain the agent to'),
      ),
    ),
    prompt: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(10000)),
      v.description('The prompt describing what data to extract'),
    ),
    schema: v.optional(
      v.pipe(v.object({}), v.description('Optional JSON schema to structure the extracted data')),
    ),
    maxCredits: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
        ),
      ),
    ),
    strictConstrainToURLs: v.optional(
      v.pipe(
        v.boolean(),
        v.description('If true, agent will only visit URLs provided in the urls array'),
      ),
    ),
    model: v.pipe(
      v.optional(v.picklist(['spark-2', 'spark-1-mini', 'spark-1-pro']), 'spark-2'),
      v.description(
        'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
      ),
    ),
    effort: v.optional(
      v.pipe(
        v.picklist(['low', 'medium', 'high']),
        v.description(
          'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
        ),
      ),
    ),
    webhook: v.optional(
      v.pipe(
        v.object({
          url: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('The URL to send webhook events to.'),
          ),
          headers: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('Headers to send to the webhook URL.'),
            ),
          ),
          metadata: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description(
                'Custom metadata that will be included in all webhook payloads for this agent job.',
              ),
            ),
          ),
          events: v.pipe(
            v.optional(
              v.array(v.picklist(['started', 'action', 'completed', 'failed', 'cancelled'])),
              ['started', 'action', 'completed', 'failed', 'cancelled'],
            ),
            v.description('The events to send to the webhook URL. Defaults to all events.'),
          ),
        }),
        v.description(
          'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
        ),
      ),
    ),
    auditMetadata: v.optional(AuditMetadataSchema),
    threatProtection: v.optional(ThreatProtectionOverrideSchema),
    threadId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
        ),
      ),
    ),
    mode: v.pipe(
      v.optional(v.picklist(['extract', 'chat']), 'extract'),
      v.description(
        "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
      ),
    ),
    exchange: v.optional(
      v.pipe(
        v.strictObject({
          enabled: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
            ),
          ),
          toolkits: v.optional(
            v.pipe(
              v.pipe(v.array(v.string()), v.maxLength(5)),
              v.description(
                'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
              ),
            ),
          ),
          maxCalls: v.pipe(
            v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)), 16),
            v.description('Most provider calls the agent may make in this turn.'),
          ),
          requireApproval: v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
            ),
          ),
          approve: v.optional(
            v.pipe(
              v.strictObject({
                approvalId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The `pendingApproval.id` to answer.'),
                ),
                callIds: v.optional(
                  v.pipe(
                    v.array(v.string()),
                    v.description(
                      'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
                    ),
                  ),
                ),
                always: v.pipe(
                  v.optional(v.boolean(), false),
                  v.description(
                    'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
                  ),
                ),
              }),
              v.description(
                'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
              ),
            ),
          ),
          decline: v.optional(
            v.pipe(
              v.strictObject({
                approvalId: v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                    ),
                  ),
                  v.description('The `pendingApproval.id` to answer.'),
                ),
              }),
              v.description(
                'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
              ),
            ),
          ),
          onTermsRequired: v.pipe(
            v.optional(v.picklist(['skip', 'ask']), 'skip'),
            v.description(
              "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
            ),
          ),
        }),
        v.description(
          "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      success: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      threadId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'The thread this run belongs to. Pass it as `threadId` to continue the thread.',
        ),
      ),
      threadTurn: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("This run's turn in the thread, starting at 1."),
      ),
    }),
  ),
})

export const getAgentJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.object({
    success: v.optional(v.boolean()),
    status: v.optional(v.picklist(['processing', 'completed', 'failed'])),
    data: v.optional(
      v.pipe(
        v.object({}),
        v.description(
          'The extracted data (only present when status is completed). Never set on a failed run, including one that stopped at its credit limit.',
        ),
      ),
    ),
    partial: v.optional(
      v.pipe(
        v.any(),
        v.description(
          'Best-effort JSON recovered from an incomplete run. Only present on some failed runs, such as one that reached `maxCredits`; never present while the run is processing. It may be missing rows or fields, so do not treat it as a completed result.',
        ),
      ),
    ),
    partialSchemaValid: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Whether `partial` validates against the request's JSON schema. Only present when `partial` is present and the request included a `schema`.",
        ),
      ),
    ),
    stopReason: v.optional(
      v.pipe(
        v.literal('credit_limit_reached'),
        v.description(
          'Why a failed run stopped early. `credit_limit_reached` means the run hit its `maxCredits` limit. Only present when status is failed.',
        ),
      ),
    ),
    message: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'A note from the agent about the result. In `chat` mode, a follow-up that asks for no new data is answered here instead of in `data`. On a failed credit-limit stop, it may explain what is incomplete.',
        ),
      ),
    ),
    model: v.pipe(
      v.optional(v.picklist(['spark-2', 'spark-1-pro', 'spark-1-mini']), 'spark-2'),
      v.description(
        'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
      ),
    ),
    effort: v.optional(
      v.pipe(
        v.picklist(['low', 'medium', 'high']),
        v.description(
          'Reasoning budget used for the agent run (only present for runs that set effort)',
        ),
      ),
    ),
    error: v.optional(
      v.pipe(v.string(), v.description('Error message (only present when status is failed)')),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    creditsUsed: v.optional(v.number()),
    threadId: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description('The thread this run belongs to.'),
      ),
    ),
    threadTurn: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description("This run's turn in the thread, starting at 1."),
      ),
    ),
    mode: v.optional(v.picklist(['extract', 'chat'])),
    suggestions: v.optional(
      v.pipe(
        v.array(v.partial(v.object({ label: v.string(), prompt: v.string() }))),
        v.description('Follow-ups the agent offers for the next turn of the thread.'),
      ),
    ),
    pendingApproval: v.optional(AgentPendingApprovalSchema),
    exchange: v.optional(AgentExchangeSummarySchema),
  }),
})

export const deleteAgentJobIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(v.object({ success: v.boolean() })),
})

export const getAgentJobIdTraceHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  query: v.partial(v.object({ liveView: v.picklist(['true', 'false']) })),
  response: v.partial(
    v.object({
      success: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      events: v.pipe(
        v.array(AgentTraceEventSchema),
        v.description(
          'Canonical execution events for the run; group by agent.id, then order each group by producerSequence, which is monotonic per emitting agent. artifact.updated events carry the snapshotId values used by the snapshots endpoint.',
        ),
      ),
      creditsUsed: v.pipe(
        v.number(),
        v.description('Credits consumed so far, capped at maxCredits if one was set.'),
      ),
      activeBrowserSessions: v.pipe(
        v.array(
          v.partial(
            v.object({
              id: v.string(),
              liveViewUrl: v.string(),
              viewport: v.partial(v.object({ width: v.number(), height: v.number() })),
            }),
          ),
        ),
        v.description('Currently active browser sessions (only present when liveView=true).'),
      ),
    }),
  ),
})

export const getAgentJobIdSnapshotsSnapshotIdHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
    snapshotId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: v.partial(
    v.object({
      success: v.boolean(),
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      snapshotId: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      snapshot: v.pipe(
        v.string(),
        v.description(
          "The snapshot content as a JSON-encoded string — the agent's working output artifact at that point in the run.",
        ),
      ),
    }),
  ),
})

export const getTeamCreditUsageHandler = defineHandler({
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      data: v.partial(
        v.object({
          remainingCredits: v.pipe(
            v.number(),
            v.description('Number of credits remaining for the team'),
            v.metadata({ examples: [1000] }),
          ),
          planCredits: v.pipe(
            v.number(),
            v.description(
              'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
            ),
            v.metadata({ examples: [500000] }),
          ),
          billingPeriodStart: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Start date of the current billing period.'),
            v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
          ),
          billingPeriodEnd: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('End date of the current billing period.'),
            v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getTeamCreditUsageHistoricalHandler = defineHandler({
  query: v.object({
    byApiKey: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      periods: v.array(
        v.partial(
          v.object({
            startDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Start date of the billing period'),
              v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
            ),
            endDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('End date of the billing period'),
              v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
            ),
            apiKey: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Name of the API key used for the billing period. null if byApiKey is false (default)',
              ),
            ),
            totalCredits: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total number of credits used in the billing period'),
              v.metadata({ examples: [1000] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getTeamTokenUsageHandler = defineHandler({
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      data: v.partial(
        v.object({
          remainingTokens: v.pipe(
            v.number(),
            v.description('Number of tokens remaining for the team'),
            v.metadata({ examples: [1000] }),
          ),
          planTokens: v.pipe(
            v.number(),
            v.description('Number of tokens in the plan. This does not include coupon tokens.'),
            v.metadata({ examples: [500000] }),
          ),
          billingPeriodStart: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('Start date of the current billing period.'),
            v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
          ),
          billingPeriodEnd: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            v.description('End date of the current billing period.'),
            v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
          ),
        }),
      ),
    }),
  ),
})

export const getTeamTokenUsageHistoricalHandler = defineHandler({
  query: v.object({
    byApiKey: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      periods: v.array(
        v.partial(
          v.object({
            startDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('Start date of the billing period'),
              v.metadata({ examples: ['2025-01-01T00:00:00Z'] }),
            ),
            endDate: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('End date of the billing period'),
              v.metadata({ examples: ['2025-01-31T23:59:59Z'] }),
            ),
            apiKey: v.pipe(
              v.nullable(v.string()),
              v.description(
                'Name of the API key used for the billing period. null if byApiKey is false (default)',
              ),
            ),
            totalTokens: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Total number of tokens used in the billing period'),
              v.metadata({ examples: [1000] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getTeamQueueStatusHandler = defineHandler({
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      jobsInQueue: v.pipe(v.number(), v.description('Number of jobs currently in your queue')),
      activeJobsInQueue: v.pipe(v.number(), v.description('Number of jobs currently active')),
      waitingJobsInQueue: v.pipe(v.number(), v.description('Number of jobs currently waiting')),
      maxConcurrency: v.pipe(
        v.number(),
        v.description('Maximum number of concurrent active jobs based on your plan'),
      ),
      mostRecentSuccess: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description('Timestamp of the most recent successful job'),
      ),
    }),
  ),
})

export const getTeamActivityHandler = defineHandler({
  query: v.object({
    endpoint: v.optional(
      v.picklist([
        'scrape',
        'crawl',
        'batch_scrape',
        'search',
        'extract',
        'llmstxt',
        'deep_research',
        'map',
        'agent',
        'browser',
        'interact',
      ]),
    ),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    cursor: v.optional(v.string()),
  }),
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      data: v.array(
        v.partial(
          v.object({
            id: v.pipe(
              v.string(),
              v.description(
                'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
              ),
            ),
            endpoint: v.pipe(
              v.picklist([
                'scrape',
                'crawl',
                'batch_scrape',
                'search',
                'extract',
                'llmstxt',
                'deep_research',
                'map',
                'agent',
                'browser',
                'interact',
              ]),
              v.description('The endpoint used for this job'),
            ),
            api_version: v.pipe(
              v.string(),
              v.description('The API version used for this request'),
              v.metadata({ examples: ['v1'] }),
            ),
            created_at: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('When the job was created'),
            ),
            target: v.pipe(
              v.nullable(v.string()),
              v.description('The URL or query that was submitted'),
            ),
          }),
        ),
      ),
      cursor: v.pipe(
        v.nullable(v.string()),
        v.description('Cursor to use for the next page. Null if there are no more results.'),
      ),
      has_more: v.pipe(v.boolean(), v.description('Whether there are more results available')),
    }),
  ),
})

export const getTeamThreatProtectionHandler = defineHandler({
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      data: v.partial(
        v.object({
          mode: v.pipe(
            v.picklist(['off', 'normal']),
            v.description(
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            ),
            v.metadata({ examples: ['normal'] }),
          ),
          riskScoreThreshold: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description(
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            ),
            v.metadata({ examples: [75] }),
          ),
          blacklist: v.pipe(
            v.array(v.string()),
            v.description(
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            ),
            v.metadata({ examples: [['*.risky.example']] }),
          ),
          whitelist: v.pipe(
            v.array(v.string()),
            v.description('Exact domains or globs always allowed. Wins over every other rule.'),
            v.metadata({ examples: [['*.trusted.example']] }),
          ),
          blockedTlds: v.pipe(
            v.array(v.string()),
            v.description('Top-level domains to block outright, lowercase without a leading dot.'),
            v.metadata({ examples: [['zip']] }),
          ),
          failurePolicy: v.pipe(
            v.picklist(['open', 'closed']),
            v.description(
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            ),
            v.metadata({ examples: ['closed'] }),
          ),
          allowRequestOverrides: v.pipe(
            v.boolean(),
            v.description(
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            ),
            v.metadata({ examples: [true] }),
          ),
          configured: v.pipe(
            v.boolean(),
            v.description('Whether the organization has saved a policy (vs. serving defaults).'),
            v.metadata({ examples: [true] }),
          ),
          updatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const putTeamThreatProtectionHandler = defineHandler({
  json: v.object({
    mode: v.pipe(
      v.picklist(['off', 'normal']),
      v.description(
        'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
      ),
      v.metadata({ examples: ['normal'] }),
    ),
    riskScoreThreshold: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
        v.description(
          'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
        ),
        v.metadata({ examples: [75] }),
      ),
    ),
    blacklist: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
        ),
        v.metadata({ examples: [['*.risky.example']] }),
      ),
    ),
    whitelist: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Exact domains or globs always allowed. Wins over every other rule.'),
        v.metadata({ examples: [['*.trusted.example']] }),
      ),
    ),
    blockedTlds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Top-level domains to block outright, lowercase without a leading dot.'),
        v.metadata({ examples: [['zip']] }),
      ),
    ),
    failurePolicy: v.optional(
      v.pipe(
        v.picklist(['open', 'closed']),
        v.description(
          'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
        ),
        v.metadata({ examples: ['closed'] }),
      ),
    ),
    allowRequestOverrides: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      data: v.partial(
        v.object({
          mode: v.pipe(
            v.picklist(['off', 'normal']),
            v.description(
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            ),
            v.metadata({ examples: ['normal'] }),
          ),
          riskScoreThreshold: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
            v.description(
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            ),
            v.metadata({ examples: [75] }),
          ),
          blacklist: v.pipe(
            v.array(v.string()),
            v.description(
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            ),
            v.metadata({ examples: [['*.risky.example']] }),
          ),
          whitelist: v.pipe(
            v.array(v.string()),
            v.description('Exact domains or globs always allowed. Wins over every other rule.'),
            v.metadata({ examples: [['*.trusted.example']] }),
          ),
          blockedTlds: v.pipe(
            v.array(v.string()),
            v.description('Top-level domains to block outright, lowercase without a leading dot.'),
            v.metadata({ examples: [['zip']] }),
          ),
          failurePolicy: v.pipe(
            v.picklist(['open', 'closed']),
            v.description(
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            ),
            v.metadata({ examples: ['closed'] }),
          ),
          allowRequestOverrides: v.pipe(
            v.boolean(),
            v.description(
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            ),
            v.metadata({ examples: [true] }),
          ),
          configured: v.pipe(
            v.boolean(),
            v.description('Whether the organization has saved a policy (vs. serving defaults).'),
            v.metadata({ examples: [true] }),
          ),
          updatedAt: v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const postSearchHandler = defineHandler({
  json: v.object({
    query: v.pipe(v.pipe(v.string(), v.maxCodePoints(500)), v.description('The search query')),
    limit: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
      v.description(
        'Maximum number of results to return (per source type when using multiple sources)',
      ),
    ),
    sources: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.object({
              type: v.literal('web'),
              tbs: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                  ),
                ),
              ),
              location: v.optional(
                v.pipe(v.string(), v.description('Location parameter for search results')),
              ),
            }),
            v.object({ type: v.literal('images') }),
            v.object({ type: v.literal('news') }),
            v.strictObject({ type: v.literal('alexandria') }),
          ]),
        ),
        v.description(
          'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
        ),
      ),
    ),
    domainTools: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
        ),
      ),
    ),
    toolDetail: v.pipe(
      v.optional(v.picklist(['compact', 'summary', 'full']), 'compact'),
      v.description(
        'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
      ),
    ),
    categories: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.object({ type: v.literal('developer') }),
            v.object({ type: v.literal('gov') }),
            v.object({ type: v.literal('research') }),
            v.object({ type: v.literal('pdf') }),
          ]),
        ),
        v.description(
          'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
        ),
      ),
    ),
    includeDomains: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ),
        v.description(
          'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
        ),
      ),
    ),
    excludeDomains: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ),
        v.description(
          'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
        ),
      ),
    ),
    tbs: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
        ),
      ),
    ),
    location: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
        ),
      ),
    ),
    country: v.pipe(
      v.optional(v.string(), 'US'),
      v.description(
        'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
      ),
    ),
    safe: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
        ),
      ),
    ),
    timeout: v.pipe(
      v.optional(v.pipe(v.number(), v.integer()), 60000),
      v.description('Timeout in milliseconds'),
    ),
    ignoreInvalidURLs: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
      ),
    ),
    highlights: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
      ),
    ),
    enterprise: v.optional(
      v.pipe(
        v.array(v.picklist(['anon', 'zdr'])),
        v.description(
          'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
        ),
      ),
    ),
    scrapeOptions: v.pipe(
      v.optional(ScrapeOptionsSchema, {}),
      v.description('Options for scraping search results'),
    ),
    threatProtection: v.optional(ThreatProtectionOverrideSchema),
  }),
  response: v.partial(
    v.object({
      success: v.boolean(),
      data: v.pipe(
        v.partial(
          v.object({
            web: v.array(
              v.partial(
                v.object({
                  title: v.pipe(v.string(), v.description('Title from search result')),
                  description: v.pipe(v.string(), v.description('Description from search result')),
                  url: v.pipe(v.string(), v.description('URL of the search result')),
                  markdown: v.pipe(
                    v.nullable(v.string()),
                    v.description('Markdown content if scraping was requested'),
                  ),
                  html: v.pipe(
                    v.nullable(v.string()),
                    v.description('HTML content if requested in formats'),
                  ),
                  rawHtml: v.pipe(
                    v.nullable(v.string()),
                    v.description('Raw HTML content if requested in formats'),
                  ),
                  links: v.pipe(
                    v.array(v.string()),
                    v.description('Links found if requested in formats'),
                  ),
                  screenshot: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                    ),
                  ),
                  audio: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                    ),
                  ),
                  video: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                    ),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      sourceURL: v.pipe(
                        v.string(),
                        v.description(
                          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                        ),
                      ),
                      url: v.pipe(
                        v.string(),
                        v.description(
                          'The final URL of the page after all redirects have been followed.',
                        ),
                      ),
                      statusCode: v.pipe(v.number(), v.integer()),
                      numPages: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                        ),
                      ),
                      totalPages: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                        ),
                      ),
                      error: v.nullable(v.string()),
                    }),
                  ),
                }),
              ),
            ),
            images: v.array(
              v.partial(
                v.object({
                  title: v.pipe(v.string(), v.description('Title from search result')),
                  imageUrl: v.pipe(v.string(), v.description('URL of the image')),
                  imageWidth: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Width of the image'),
                  ),
                  imageHeight: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Height of the image'),
                  ),
                  url: v.pipe(v.string(), v.description('URL of the search result')),
                  position: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Position of the search result'),
                  ),
                }),
              ),
            ),
            news: v.array(
              v.partial(
                v.object({
                  title: v.pipe(v.string(), v.description('Title of the article')),
                  snippet: v.pipe(v.string(), v.description('Snippet from the article')),
                  url: v.pipe(v.string(), v.description('URL of the article')),
                  date: v.pipe(v.string(), v.description('Date of the article')),
                  imageUrl: v.pipe(v.string(), v.description('Image URL of the article')),
                  position: v.pipe(
                    v.pipe(v.number(), v.integer()),
                    v.description('Position of the article'),
                  ),
                  markdown: v.pipe(
                    v.nullable(v.string()),
                    v.description('Markdown content if scraping was requested'),
                  ),
                  html: v.pipe(
                    v.nullable(v.string()),
                    v.description('HTML content if requested in formats'),
                  ),
                  rawHtml: v.pipe(
                    v.nullable(v.string()),
                    v.description('Raw HTML content if requested in formats'),
                  ),
                  links: v.pipe(
                    v.array(v.string()),
                    v.description('Links found if requested in formats'),
                  ),
                  screenshot: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                    ),
                  ),
                  audio: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                    ),
                  ),
                  video: v.pipe(
                    v.nullable(v.string()),
                    v.description(
                      'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                    ),
                  ),
                  metadata: v.partial(
                    v.object({
                      title: v.string(),
                      description: v.string(),
                      sourceURL: v.pipe(
                        v.string(),
                        v.description(
                          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                        ),
                      ),
                      url: v.pipe(
                        v.string(),
                        v.description(
                          'The final URL of the page after all redirects have been followed.',
                        ),
                      ),
                      statusCode: v.pipe(v.number(), v.integer()),
                      numPages: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                        ),
                      ),
                      totalPages: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.description(
                          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                        ),
                      ),
                      error: v.nullable(v.string()),
                    }),
                  ),
                }),
              ),
            ),
            tools: v.pipe(
              v.array(DiscoveredToolSchema),
              v.description(
                'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
              ),
            ),
          }),
        ),
        v.description(
          'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
        ),
      ),
      warning: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
        ),
      ),
      id: v.pipe(v.string(), v.description('The ID of the search job')),
      creditsUsed: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of credits used for the search'),
      ),
    }),
  ),
})

export const postSearchJobIdFeedbackHandler = defineHandler({
  param: v.object({
    jobId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: SearchFeedbackRequestSchema,
  response: FeedbackResponseSchema,
})

export const getSearchResearchPapersHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.minCodePoints(1)),
    k: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '40',
      ),
      v.metadata({ default: 40 }),
    ),
    authors: v.optional(v.string()),
    categories: v.optional(v.string()),
    from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
  response: ResearchSearchPapersResponseSchema,
})

export const getSearchResearchPapersIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    query: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    k: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 50 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(50),
        ),
        '4',
      ),
      v.metadata({ default: 4 }),
    ),
  }),
  response: v.union([ResearchPaperMetadataResponseSchema, ResearchReadPaperResponseSchema]),
})

export const getSearchResearchPapersIdSimilarHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    intent: v.pipe(v.string(), v.minCodePoints(1)),
    mode: v.optional(v.picklist(['similar', 'citers', 'references']), 'similar'),
    k: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(500),
        ),
        '40',
      ),
      v.metadata({ default: 40 }),
    ),
    rerank: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    anchor: v.optional(v.string()),
  }),
  response: ResearchSimilarPapersResponseSchema,
})

export const getSearchDeveloperHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.minCodePoints(1)),
    k: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    types: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.picklist(['doc', 'issue', 'pull_request', 'readme'])),
      ),
    ),
    repos: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sources: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
        v.maxLength(20),
      ),
    ),
    skills: v.optional(v.literal('only')),
    passages: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 5 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(5),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Rust'] }))),
    topic: v.optional(v.pipe(v.string(), v.metadata({ examples: ['async'] }))),
    license: v.optional(v.pipe(v.string(), v.metadata({ examples: ['MIT'] }))),
    min_stars: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    max_stars: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
      ),
    ),
    archived: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    fork: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: DeveloperSearchResponseSchema,
})

export const postSearchDeveloperHandler = defineHandler({
  json: v.object({
    query: v.pipe(v.string(), v.minCodePoints(1)),
    k: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
    types: v.optional(v.array(v.picklist(['doc', 'issue', 'pull_request', 'readme']))),
    repos: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
        ),
      ),
    ),
    sources: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512))),
          v.maxLength(20),
        ),
        v.description(
          'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
        ),
      ),
    ),
    skills: v.optional(
      v.pipe(
        v.literal('only'),
        v.description('Set to `only` to limit the search to indexed agent-skill files.'),
      ),
    ),
    passages: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(5)), 1),
    language: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
        ),
        v.metadata({ examples: ['Rust'] }),
      ),
    ),
    topic: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        v.metadata({ examples: ['async'] }),
      ),
    ),
    license: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
        v.metadata({ examples: ['MIT'] }),
      ),
    ),
    min_stars: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
      ),
    ),
    max_stars: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(0)),
        v.description(
          'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
      ),
    ),
    archived: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
      ),
    ),
    fork: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        ),
      ),
    ),
  }),
  response: DeveloperSearchResponseSchema,
})

export const getSearchGovHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.minCodePoints(1)),
    k: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    jurisdiction: v.optional(v.pipe(v.string(), v.regex(/^us(-[a-zA-Z]{2})?$/))),
    court: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    courtType: v.optional(
      v.picklist([
        'federal-supreme',
        'federal-appellate',
        'federal-district',
        'federal-bankruptcy',
        'federal-special',
        'military',
        'state-supreme',
        'state-appellate',
        'state-trial',
        'state-special',
        'state-attorney-general',
      ]),
    ),
    cites: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
    domain: v.optional(v.pipe(v.string(), v.minCodePoints(1))),
  }),
  response: GovSearchResponseSchema,
})

export const postSearchGovHandler = defineHandler({
  json: v.strictObject({
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Natural-language question or search phrase.'),
    ),
    k: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 10),
      v.description('Number of results to return.'),
    ),
    jurisdiction: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^us(-[a-zA-Z]{2})?$/)),
        v.description(
          'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
        ),
      ),
    ),
    court: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
        ),
      ),
    ),
    courtType: v.optional(
      v.pipe(
        v.picklist([
          'federal-supreme',
          'federal-appellate',
          'federal-district',
          'federal-bankruptcy',
          'federal-special',
          'military',
          'state-supreme',
          'state-appellate',
          'state-trial',
          'state-special',
          'state-attorney-general',
        ]),
        v.description(
          'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
        ),
      ),
    ),
    cites: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description(
          'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
        ),
      ),
    ),
    domain: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Keep only pages from one site, such as `irs.gov`.'),
      ),
    ),
  }),
  response: GovSearchResponseSchema,
})

export const getInteractHandler = defineHandler({
  query: v.partial(v.object({ status: v.picklist(['active', 'destroyed']) })),
  response: v.partial(
    v.object({
      success: v.boolean(),
      sessions: v.array(
        v.partial(
          v.object({
            id: v.string(),
            status: v.picklist(['active', 'destroyed']),
            cdpUrl: v.string(),
            liveViewUrl: v.string(),
            interactiveLiveViewUrl: v.pipe(
              v.string(),
              v.description(
                'URL to interact with the interact session in real time (click, type, scroll)',
              ),
            ),
            streamWebView: v.boolean(),
            createdAt: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            lastActivity: v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postInteractHandler = defineHandler({
  json: v.object({
    ttl: v.pipe(
      v.optional(v.pipe(v.number(), v.integer(), v.minValue(30), v.maxValue(3600)), 300),
      v.description('Total time-to-live in seconds for the interact session'),
    ),
    activityTtl: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(3600)),
        v.description('Time in seconds before the session is destroyed due to inactivity'),
      ),
    ),
    streamWebView: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether to stream a live view of the browser'),
    ),
    blockAds: v.pipe(
      v.optional(v.boolean(), true),
      v.description(
        "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
      ),
    ),
    profile: v.optional(
      v.pipe(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('A name for the profile. Sessions with the same name share storage.'),
          ),
          saveChanges: v.pipe(
            v.optional(v.boolean(), true),
            v.description(
              'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
            ),
          ),
        }),
        v.description(
          'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
        ),
      ),
    ),
    location: v.optional(
      v.pipe(
        v.strictObject({
          country: v.pipe(
            v.string(),
            v.description(
              'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
            ),
            v.metadata({ examples: ['GB'] }),
          ),
        }),
        v.description(
          "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      success: v.boolean(),
      id: v.pipe(v.string(), v.description('The unique session identifier')),
      cdpUrl: v.pipe(
        v.string(),
        v.description('WebSocket URL for Chrome DevTools Protocol access'),
      ),
      liveViewUrl: v.pipe(
        v.string(),
        v.description('URL to view the interact session in real time'),
      ),
      interactiveLiveViewUrl: v.pipe(
        v.string(),
        v.description(
          'URL to interact with the interact session in real time (click, type, scroll)',
        ),
      ),
      expiresAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the session will expire based on TTL'),
      ),
    }),
  ),
})

export const postInteractSessionIdExecuteHandler = defineHandler({
  param: v.object({ sessionId: v.string() }),
  json: v.object({
    code: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100000)),
      v.description('Code to execute in the browser sandbox'),
    ),
    language: v.pipe(
      v.optional(v.picklist(['python', 'node', 'bash']), 'node'),
      v.description(
        'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
      ),
    ),
    timeout: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(300)),
        v.description('Execution timeout in seconds'),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      success: v.boolean(),
      stdout: v.pipe(
        v.nullable(v.string()),
        v.description('Standard output from the code execution'),
      ),
      result: v.pipe(v.nullable(v.string()), v.description('Standard output (alias for stdout)')),
      stderr: v.pipe(
        v.nullable(v.string()),
        v.description('Standard error output from the code execution'),
      ),
      exitCode: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('Exit code of the executed process'),
      ),
      killed: v.pipe(v.boolean(), v.description('Whether the process was killed due to timeout')),
      error: v.pipe(
        v.nullable(v.string()),
        v.description('Error message if the code raised an exception'),
      ),
    }),
  ),
})

export const deleteInteractSessionIdHandler = defineHandler({
  param: v.object({ sessionId: v.string() }),
  response: v.partial(
    v.object({
      success: v.boolean(),
      sessionDurationMs: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Total session duration in milliseconds'),
      ),
      creditsBilled: v.pipe(v.number(), v.description('Number of credits billed for the session')),
    }),
  ),
})

export const postSupportAskHandler = defineHandler({
  json: SupportAskRequestSchema,
  response: SupportAskResponseSchema,
})

export const postFeedbackHandler = defineHandler({
  json: EndpointFeedbackRequestSchema,
  response: FeedbackResponseSchema,
})
