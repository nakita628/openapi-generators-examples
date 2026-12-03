import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AuditMetadataSchema = v.pipe(
  v.pipe(
    v.strictObject({
      username: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(1024)),
        v.description('The username associated with the request.'),
      ),
    }),
    v.description(
      'User attribution included with SIEM logging events when SIEM Logging is enabled for the organization.',
    ),
  ),
  v.metadata({ ref: 'AuditMetadata' }),
)

export type AuditMetadata = v.InferOutput<typeof AuditMetadataSchema>

export const AgentTraceAgentSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AgentTraceAgent' }),
)

export type AgentTraceAgent = v.InferOutput<typeof AgentTraceAgentSchema>

export const AgentTraceErrorSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AgentTraceError' }),
)

export type AgentTraceError = v.InferOutput<typeof AgentTraceErrorSchema>

export const AgentTraceArtifactSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AgentTraceArtifact' }),
)

export type AgentTraceArtifact = v.InferOutput<typeof AgentTraceArtifactSchema>

export const AgentTraceEventSchema = v.pipe(
  v.pipe(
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
        outcome: v.picklist([
          'succeeded',
          'failed',
          'cancelled',
          'refused',
          'credit_limit_reached',
        ]),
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
        parameters: v.pipe(
          v.any(),
          v.description('The input passed to the tool (arbitrary JSON).'),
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
  ),
  v.metadata({ ref: 'AgentTraceEvent' }),
)

export type AgentTraceEvent = v.InferOutput<typeof AgentTraceEventSchema>

export const SuccessResponseSchema = v.pipe(
  v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })),
  v.metadata({ ref: 'SuccessResponse' }),
)

export type SuccessResponse = v.InferOutput<typeof SuccessResponseSchema>

export const MonitorScheduleSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MonitorSchedule' }),
)

export type MonitorSchedule = v.InferOutput<typeof MonitorScheduleSchema>

export const MonitorWebhookSchema = v.pipe(
  v.pipe(
    v.object({
      url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to send monitor webhooks to.'),
      ),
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
  ),
  v.metadata({ ref: 'MonitorWebhook' }),
)

export type MonitorWebhook = v.InferOutput<typeof MonitorWebhookSchema>

export const MonitorNotificationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MonitorNotification' }),
)

export type MonitorNotification = v.InferOutput<typeof MonitorNotificationSchema>

export const FormatsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'Formats' }),
)

export type Formats = v.InferOutput<typeof FormatsSchema>

export const RedactPIIEntitySchema = v.pipe(
  v.pipe(
    v.picklist(['PERSON', 'EMAIL', 'PHONE', 'LOCATION', 'FINANCIAL', 'SECRET']),
    v.description('Public PII entity buckets supported by Firecrawl redaction.'),
  ),
  v.metadata({ ref: 'RedactPIIEntity' }),
)

export type RedactPIIEntity = v.InferOutput<typeof RedactPIIEntitySchema>

export const RedactPIIOptionsSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'RedactPIIOptions' }),
)

export type RedactPIIOptions = v.InferOutput<typeof RedactPIIOptionsSchema>

export const ThreatProtectionOverrideSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ThreatProtectionOverride' }),
)

export type ThreatProtectionOverride = v.InferOutput<typeof ThreatProtectionOverrideSchema>

export const ScrapeOptionsSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ScrapeOptions' }),
)

export type ScrapeOptions = v.InferOutput<typeof ScrapeOptionsSchema>

export const MonitorTargetSchema = v.pipe(
  v.union([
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
  ]),
  v.metadata({ ref: 'MonitorTarget' }),
)

export type MonitorTarget = v.InferOutput<typeof MonitorTargetSchema>

export const MonitorCreateRequestSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'MonitorCreateRequest' }),
)

export type MonitorCreateRequest = v.InferOutput<typeof MonitorCreateRequestSchema>

export const MonitorUpdateRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'MonitorUpdateRequest' }),
)

export type MonitorUpdateRequest = v.InferOutput<typeof MonitorUpdateRequestSchema>

export const MonitorSummarySchema = v.pipe(
  v.partial(
    v.object({
      totalPages: v.pipe(v.number(), v.integer()),
      same: v.pipe(v.number(), v.integer()),
      changed: v.pipe(v.number(), v.integer()),
      new: v.pipe(v.number(), v.integer()),
      removed: v.pipe(v.number(), v.integer()),
      error: v.pipe(v.number(), v.integer()),
    }),
  ),
  v.metadata({ ref: 'MonitorSummary' }),
)

export type MonitorSummary = v.InferOutput<typeof MonitorSummarySchema>

export const MonitorSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Monitor' }),
)

export type Monitor = v.InferOutput<typeof MonitorSchema>

export const MonitorCheckSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MonitorCheck' }),
)

export type MonitorCheck = v.InferOutput<typeof MonitorCheckSchema>

export const MonitorPageJudgmentSchema = v.pipe(
  v.nullable(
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
  ),
  v.metadata({ ref: 'MonitorPageJudgment' }),
)

export type MonitorPageJudgment = v.InferOutput<typeof MonitorPageJudgmentSchema>

export const MonitorCheckPageSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MonitorCheckPage' }),
)

export type MonitorCheckPage = v.InferOutput<typeof MonitorCheckPageSchema>

export const MonitorResponseSchema = v.pipe(
  v.partial(v.object({ success: v.boolean(), data: MonitorSchema })),
  v.metadata({ ref: 'MonitorResponse' }),
)

export type MonitorResponse = v.InferOutput<typeof MonitorResponseSchema>

export const MonitorListResponseSchema = v.pipe(
  v.partial(v.object({ success: v.boolean(), data: v.array(MonitorSchema) })),
  v.metadata({ ref: 'MonitorListResponse' }),
)

export type MonitorListResponse = v.InferOutput<typeof MonitorListResponseSchema>

export const MonitorRunResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MonitorRunResponse' }),
)

export type MonitorRunResponse = v.InferOutput<typeof MonitorRunResponseSchema>

export const MonitorCheckListResponseSchema = v.pipe(
  v.partial(v.object({ success: v.boolean(), data: v.array(MonitorCheckSchema) })),
  v.metadata({ ref: 'MonitorCheckListResponse' }),
)

export type MonitorCheckListResponse = v.InferOutput<typeof MonitorCheckListResponseSchema>

export const MonitorCheckDetailResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MonitorCheckDetailResponse' }),
)

export type MonitorCheckDetailResponse = v.InferOutput<typeof MonitorCheckDetailResponseSchema>

export const ParseFormatsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'ParseFormats' }),
)

export type ParseFormats = v.InferOutput<typeof ParseFormatsSchema>

export const ParseOptionsSchema = v.pipe(
  v.pipe(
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
          v.description(
            'Controls file parser behavior when relevant (for example PDF parser mode).',
          ),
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
  ),
  v.metadata({ ref: 'ParseOptions' }),
)

export type ParseOptions = v.InferOutput<typeof ParseOptionsSchema>

export const DiscoveredToolSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'DiscoveredTool' }),
)

export type DiscoveredTool = v.InferOutput<typeof DiscoveredToolSchema>

export const ScrapeResponseSchema = v.pipe(
  v.partial(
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
                          textPrimary: v.pipe(
                            v.string(),
                            v.description('Primary text color (hex).'),
                          ),
                          textSecondary: v.pipe(
                            v.string(),
                            v.description('Secondary text color (hex).'),
                          ),
                          link: v.pipe(v.string(), v.description('Link color (hex).')),
                          success: v.pipe(
                            v.string(),
                            v.description('Success/positive color (hex).'),
                          ),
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
                                v.pipe(
                                  v.string(),
                                  v.description('Alternative text for the image.'),
                                ),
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
                            id: v.optional(
                              v.pipe(v.string(), v.description('The item identifier.')),
                            ),
                            name: v.pipe(v.string(), v.description('The item name.')),
                            description: v.optional(
                              v.pipe(
                                v.nullable(v.string()),
                                v.description('The item description.'),
                              ),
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
  ),
  v.metadata({ ref: 'ScrapeResponse' }),
)

export type ScrapeResponse = v.InferOutput<typeof ScrapeResponseSchema>

export const FindToolsOptionsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FindToolsOptions' }),
)

export type FindToolsOptions = v.InferOutput<typeof FindToolsOptionsSchema>

export const AlexandriaCallSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AlexandriaCall' }),
)

export type AlexandriaCall = v.InferOutput<typeof AlexandriaCallSchema>

export const FindToolsDataSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'FindToolsData' }),
)

export type FindToolsData = v.InferOutput<typeof FindToolsDataSchema>

export const AlexandriaResultSchema = v.pipe(
  v.pipe(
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
        capability: v.optional(
          v.pipe(v.string(), v.description('The capability that was invoked.')),
        ),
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
  ),
  v.metadata({ ref: 'AlexandriaResult' }),
)

export type AlexandriaResult = v.InferOutput<typeof AlexandriaResultSchema>

export const AlexandriaScrapeResponseSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AlexandriaScrapeResponse' }),
)

export type AlexandriaScrapeResponse = v.InferOutput<typeof AlexandriaScrapeResponseSchema>

export const CrawlStatusResponseObjSchema = v.pipe(
  v.partial(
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
                    v.description(
                      'Whether this scrape was throttled due to team concurrency limits',
                    ),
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
  ),
  v.metadata({ ref: 'CrawlStatusResponseObj' }),
)

export type CrawlStatusResponseObj = v.InferOutput<typeof CrawlStatusResponseObjSchema>

export const CrawlErrorsResponseObjSchema = v.pipe(
  v.partial(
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
        v.description(
          'List of URLs that were attempted in scraping but were blocked by robots.txt',
        ),
      ),
    }),
  ),
  v.metadata({ ref: 'CrawlErrorsResponseObj' }),
)

export type CrawlErrorsResponseObj = v.InferOutput<typeof CrawlErrorsResponseObjSchema>

export const BatchScrapeStatusResponseObjSchema = v.pipe(
  v.partial(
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
                    v.description(
                      'Whether this scrape was throttled due to team concurrency limits',
                    ),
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
  ),
  v.metadata({ ref: 'BatchScrapeStatusResponseObj' }),
)

export type BatchScrapeStatusResponseObj = v.InferOutput<typeof BatchScrapeStatusResponseObjSchema>

export const CrawlResponseSchema = v.pipe(
  v.partial(v.object({ success: v.boolean(), id: v.string(), url: v.pipe(v.string(), v.url()) })),
  v.metadata({ ref: 'CrawlResponse' }),
)

export type CrawlResponse = v.InferOutput<typeof CrawlResponseSchema>

export const BatchScrapeResponseObjSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'BatchScrapeResponseObj' }),
)

export type BatchScrapeResponseObj = v.InferOutput<typeof BatchScrapeResponseObjSchema>

export const MapResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MapResponse' }),
)

export type MapResponse = v.InferOutput<typeof MapResponseSchema>

export const ExtractResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ExtractResponse' }),
)

export type ExtractResponse = v.InferOutput<typeof ExtractResponseSchema>

export const ExtractStatusResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ExtractStatusResponse' }),
)

export type ExtractStatusResponse = v.InferOutput<typeof ExtractStatusResponseSchema>

export const SearchFeedbackRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'SearchFeedbackRequest' }),
)

export type SearchFeedbackRequest = v.InferOutput<typeof SearchFeedbackRequestSchema>

export const SupportAskRequestSchema = v.pipe(
  v.looseObject({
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
  }),
  v.metadata({ ref: 'SupportAskRequest' }),
)

export type SupportAskRequest = v.InferOutput<typeof SupportAskRequestSchema>

export const SupportAskResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SupportAskResponse' }),
)

export type SupportAskResponse = v.InferOutput<typeof SupportAskResponseSchema>

export const SupportProxyErrorResponseSchema = v.pipe(
  v.partial(
    v.object({ error: v.pipe(v.string(), v.description('Support proxy or upstream error code.')) }),
  ),
  v.metadata({ ref: 'SupportProxyErrorResponse' }),
)

export type SupportProxyErrorResponse = v.InferOutput<typeof SupportProxyErrorResponseSchema>

export const ResearchIdMapSchema = v.pipe(
  v.pipe(
    v.record(v.string(), v.array(v.string())),
    v.description('Source identifiers grouped by namespace.'),
    v.metadata({ examples: [{ arxiv: ['2105.05233'] }] }),
  ),
  v.metadata({ ref: 'ResearchIdMap' }),
)

export type ResearchIdMap = v.InferOutput<typeof ResearchIdMapSchema>

export const ResearchPaperSignalsSchema = v.pipe(
  v.object({
    structural: v.pipe(v.number(), v.description('Raw structural graph signal.')),
    semantic: v.pipe(v.number(), v.description('Semantic score from the intent search.')),
    articleRank: v.pipe(v.number(), v.description('Structural expansion article-rank score.')),
    seedOverlap: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description('Number of distinct seeds connected to this candidate.'),
    ),
  }),
  v.metadata({ ref: 'ResearchPaperSignals' }),
)

export type ResearchPaperSignals = v.InferOutput<typeof ResearchPaperSignalsSchema>

export const ResearchPaperResultSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'ResearchPaperResult' }),
)

export type ResearchPaperResult = v.InferOutput<typeof ResearchPaperResultSchema>

export const ResearchPaperMetadataSchema = v.pipe(
  v.object({
    paperId: v.pipe(v.string(), v.description('Canonical paper id.')),
    ids: v.optional(ResearchIdMapSchema),
    title: v.string(),
    abstract: v.string(),
    authors: v.optional(v.pipe(v.string(), v.description('Comma-joined author names.'))),
    categories: v.optional(v.pipe(v.array(v.string()), v.description('Paper categories.'))),
    createdDate: v.optional(v.pipe(v.string(), v.description('Original creation date string.'))),
    updateDate: v.optional(v.pipe(v.string(), v.description('Last-updated date string.'))),
  }),
  v.metadata({ ref: 'ResearchPaperMetadata' }),
)

export type ResearchPaperMetadata = v.InferOutput<typeof ResearchPaperMetadataSchema>

export const ResearchPassageSchema = v.pipe(
  v.object({
    text: v.pipe(v.string(), v.description('In-body passage text. May include markdown tables.')),
    score: v.pipe(v.number(), v.description('Dense similarity score for the passage.')),
  }),
  v.metadata({ ref: 'ResearchPassage' }),
)

export type ResearchPassage = v.InferOutput<typeof ResearchPassageSchema>

export const ResearchSearchPapersResponseSchema = v.pipe(
  v.object({ success: v.boolean(), results: v.array(ResearchPaperResultSchema) }),
  v.metadata({ ref: 'ResearchSearchPapersResponse' }),
)

export type ResearchSearchPapersResponse = v.InferOutput<typeof ResearchSearchPapersResponseSchema>

export const ResearchPaperMetadataResponseSchema = v.pipe(
  v.object({ success: v.boolean(), paper: ResearchPaperMetadataSchema }),
  v.metadata({ ref: 'ResearchPaperMetadataResponse' }),
)

export type ResearchPaperMetadataResponse = v.InferOutput<
  typeof ResearchPaperMetadataResponseSchema
>

export const ResearchReadPaperResponseSchema = v.pipe(
  v.object({
    success: v.boolean(),
    paper: ResearchPaperMetadataSchema,
    paperId: v.string(),
    query: v.string(),
    passages: v.array(ResearchPassageSchema),
  }),
  v.metadata({ ref: 'ResearchReadPaperResponse' }),
)

export type ResearchReadPaperResponse = v.InferOutput<typeof ResearchReadPaperResponseSchema>

export const ResearchSimilarPapersResponseSchema = v.pipe(
  v.object({
    success: v.boolean(),
    results: v.array(ResearchPaperResultSchema),
    poolSize: v.pipe(v.number(), v.integer(), v.minValue(0)),
    truncated: v.boolean(),
    note: v.optional(v.nullable(v.string())),
  }),
  v.metadata({ ref: 'ResearchSimilarPapersResponse' }),
)

export type ResearchSimilarPapersResponse = v.InferOutput<
  typeof ResearchSimilarPapersResponseSchema
>

export const DeveloperSearchResultSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeveloperSearchResult' }),
)

export type DeveloperSearchResult = v.InferOutput<typeof DeveloperSearchResultSchema>

export const DeveloperSearchResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DeveloperSearchResponse' }),
)

export type DeveloperSearchResponse = v.InferOutput<typeof DeveloperSearchResponseSchema>

export const GovSearchResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'GovSearchResponse' }),
)

export type GovSearchResponse = v.InferOutput<typeof GovSearchResponseSchema>

export const EndpointFeedbackRequestSchema = v.pipe(
  v.intersect([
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
  ]),
  v.metadata({ ref: 'EndpointFeedbackRequest' }),
)

export type EndpointFeedbackRequest = v.InferOutput<typeof EndpointFeedbackRequestSchema>

export const FeedbackResponseSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'FeedbackResponse' }),
)

export type FeedbackResponse = v.InferOutput<typeof FeedbackResponseSchema>

export const FeedbackErrorResponseSchema = v.pipe(
  v.object({
    success: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    error: v.string(),
    feedbackErrorCode: v.optional(v.string()),
    details: v.optional(v.array(v.object({}))),
  }),
  v.metadata({ ref: 'FeedbackErrorResponse' }),
)

export type FeedbackErrorResponse = v.InferOutput<typeof FeedbackErrorResponseSchema>

export const AgentPendingApprovalSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'AgentPendingApproval' }),
)

export type AgentPendingApproval = v.InferOutput<typeof AgentPendingApprovalSchema>

export const AgentExchangeSummarySchema = v.pipe(
  v.pipe(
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
                v.description(
                  'The `terms` `pendingApproval` to answer once the terms are accepted.',
                ),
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
  ),
  v.metadata({ ref: 'AgentExchangeSummary' }),
)

export type AgentExchangeSummary = v.InferOutput<typeof AgentExchangeSummarySchema>

export const MonitorIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
