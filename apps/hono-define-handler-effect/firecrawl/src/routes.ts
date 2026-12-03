import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AuditMetadataSchema = Schema.StructWithRest(
  Schema.Struct({
    username: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 1024, {
        expected: 'a string of at most 1024 characters',
      }),
    ).annotate({ description: 'The username associated with the request.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['username'].includes(key))),
  )
  .annotate({
    description:
      'User attribution included with SIEM logging events when SIEM Logging is enabled for the organization.',
  })

export type AuditMetadata = Schema.Schema.Type<typeof AuditMetadataSchema>

export const AgentTraceAgentSchema = Schema.Struct({
  id: Schema.String.check(Schema.isUUID()),
  role: Schema.Literals(['orchestrator', 'subagent', 'system']),
  name: Schema.String,
  parentId: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      description: 'ID of the parent agent (present on subagents).',
    }),
  ),
}).annotate({ description: 'Identity of the agent that emitted the event.' })

export type AgentTraceAgent = Schema.Schema.Type<typeof AgentTraceAgentSchema>

export const AgentTraceErrorSchema = Schema.Struct({
  code: Schema.Literals([
    'cancelled',
    'credit_limit_reached',
    'parent_finished',
    'refused',
    'internal',
  ]),
  source: Schema.Literals(['agent', 'tool', 'billing', 'system']),
  retryable: Schema.Boolean,
  message: Schema.String,
}).annotate({ description: 'Structured error attached to terminal and error events.' })

export type AgentTraceError = Schema.Schema.Type<typeof AgentTraceErrorSchema>

export const AgentTraceArtifactSchema = Schema.Struct({
  kind: Schema.Literals(['json', 'markdown', 'html', 'screenshot', 'text']),
  artifactId: Schema.String,
  path: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Workspace path of the artifact, e.g. /workspace/data.json.',
    }),
  ),
  snapshotId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      "Pass to GET /agent/{jobId}/snapshots/{snapshotId} to fetch this snapshot's content.",
  }),
  change: Schema.Literals(['init', 'partial', 'append', 'modify', 'update']),
  changedFields: Schema.optionalKey(Schema.Array(Schema.String)),
  itemCount: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sourceToolCallId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tool call that produced this change, when applicable.',
    }),
  ),
}).annotate({ description: 'Descriptor for a change to an output artifact.' })

export type AgentTraceArtifact = Schema.Schema.Type<typeof AgentTraceArtifactSchema>

export const AgentTraceEventSchema = Schema.Union([
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('run.started').annotate({ description: 'Emitted when the run starts.' }),
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('run.cancel_requested').annotate({
      description: 'Emitted when cancellation is requested (via DELETE /agent/{jobId}).',
    }),
    reason: Schema.Literal('user'),
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('run.finished').annotate({ description: 'Terminal event for the run.' }),
    outcome: Schema.Literals([
      'succeeded',
      'failed',
      'cancelled',
      'refused',
      'credit_limit_reached',
    ]),
    error: Schema.NullOr(AgentTraceErrorSchema).annotate({
      description: 'Null when outcome is succeeded; otherwise the structured error.',
    }),
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('agent.started').annotate({
      description: 'Emitted when an agent (orchestrator or subagent) starts.',
    }),
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('agent.finished').annotate({
      description: 'Emitted when an agent finishes.',
    }),
    outcome: Schema.Literals(['succeeded', 'failed', 'cancelled', 'refused']),
    durationMs: Schema.Number.check(Schema.isInt()),
    error: Schema.NullOr(AgentTraceErrorSchema).annotate({
      description: 'Null when outcome is succeeded; otherwise the structured error.',
    }),
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('browser.session.started').annotate({
      description: 'Emitted when a browser session starts.',
    }),
    sessionId: Schema.String,
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('browser.session.finished').annotate({
      description: 'Emitted when a browser session finishes.',
    }),
    sessionId: Schema.String,
    durationMs: Schema.Number.check(Schema.isInt()),
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('progress.reported').annotate({
      description: 'Emitted when the orchestrator reports progress.',
    }),
    phase: Schema.Literals(['planning', 'working', 'finalizing']),
    message: Schema.String,
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('reasoning.summary').annotate({
      description: "A summary of the agent's reasoning.",
    }),
    text: Schema.String,
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('tool_call.started').annotate({
      description: 'Emitted when a tool call starts.',
    }),
    toolCallId: Schema.String,
    toolName: Schema.String,
    parameters: Schema.Unknown.annotate({
      description: 'The input passed to the tool (arbitrary JSON).',
    }),
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('tool_call.finished').annotate({
      description: 'Emitted when a tool call finishes.',
    }),
    toolCallId: Schema.String,
    toolName: Schema.String,
    result: Schema.Unknown.annotate({
      description: 'The result returned by the tool (arbitrary JSON).',
    }),
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('artifact.updated').annotate({
      description: 'Emitted when an output artifact changes.',
    }),
    artifact: AgentTraceArtifactSchema,
  }),
  Schema.Struct({
    schemaVersion: Schema.Literal(1),
    eventId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'Unique ID of this event.',
    }),
    runId: Schema.String.check(Schema.isUUID()).annotate({
      description: 'The agent job ID this event belongs to.',
    }),
    occurredAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    producerSequence: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Monotonic sequence number from the emitting agent; order events by it.',
    }),
    agent: AgentTraceAgentSchema,
    type: Schema.Literal('error.occurred').annotate({
      description: 'Emitted when a non-fatal error occurs during the run.',
    }),
    error: AgentTraceErrorSchema,
  }),
]).annotate({
  description:
    'A canonical execution event from an agent run. Every event carries the envelope fields schemaVersion, eventId, runId, occurredAt, producerSequence and agent; the type field discriminates the variant. usage.recorded events are internal and never exposed, and agent.started events omit the model field.',
})

export type AgentTraceEvent = Schema.Schema.Type<typeof AgentTraceEventSchema>

export const SuccessResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
})

export type SuccessResponse = Schema.Schema.Type<typeof SuccessResponseSchema>

export const MonitorScheduleSchema = Schema.Struct({
  cron: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Five-field cron expression. Minimum interval is 5 minutes.',
      jsonSchemaExamples: ['*/30 * * * *'],
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Natural language schedule. Supported examples include `every 30 minutes`, `every 15 minutes starting at :07`, `hourly`, `every 2 hours`, `daily`, `daily at 9:00`, `daily at 9am`, `daily at 5:30 PM`, and `weekly`.',
      jsonSchemaExamples: ['every 30 minutes'],
    }),
  ),
  timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))).annotate({
    description: 'IANA timezone for the schedule.',
    jsonSchemaExamples: ['UTC'],
  }),
}).annotate({ description: 'Schedule for monitor checks. Provide either `cron` or `text`.' })

export type MonitorSchedule = Schema.Schema.Type<typeof MonitorScheduleSchema>

export const MonitorWebhookSchema = Schema.Struct({
  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
    description: 'The URL to send monitor webhooks to.',
  }),
  headers: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Headers to send to the webhook URL.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Unknown.annotate({ description: 'Custom metadata included in webhook payloads.' }),
  ),
  events: Schema.optionalKey(
    Schema.Array(Schema.Literals(['monitor.page', 'monitor.check.completed'])).annotate({
      description: 'Monitor webhook events to receive. Defaults to all monitor events.',
    }),
  ),
}).annotate({ description: 'Webhook destination for monitor page and check completion events.' })

export type MonitorWebhook = Schema.Schema.Type<typeof MonitorWebhookSchema>

export const MonitorNotificationSchema = Schema.Struct({
  email: Schema.Struct({
    enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
    recipients: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
      ).check(Schema.isMaxLength(25)),
    ),
    includeDiffs: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
      description: 'Include changed page details in email summaries.',
    }),
  }),
})

export type MonitorNotification = Schema.Schema.Type<typeof MonitorNotificationSchema>

export const FormatsSchema = Schema.Array(
  Schema.Union([
    Schema.Struct({ type: Schema.Literal('markdown') }),
    Schema.Struct({ type: Schema.Literal('summary') }),
    Schema.Struct({ type: Schema.Literal('html') }),
    Schema.Struct({ type: Schema.Literal('rawHtml') }),
    Schema.Struct({ type: Schema.Literal('rawBase64') }),
    Schema.Struct({ type: Schema.Literal('links') }),
    Schema.Struct({ type: Schema.Literal('images') }),
    Schema.Struct({
      type: Schema.Literal('attributes'),
      selectors: Schema.Array(
        Schema.StructWithRest(
          Schema.Struct({
            selector: Schema.String.annotate({ description: 'CSS selector to find elements.' }),
            attribute: Schema.String.annotate({
              description: 'Attribute name to extract (for example `data-vehicle-name` or `id`).',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['selector', 'attribute'].includes(key)),
          ),
        ),
      ).annotate({ description: 'The elements and attributes to extract.' }),
    }).annotate({
      description:
        'Extract attribute values from the elements that match CSS selectors. Returns the values in the response `attributes` field.',
    }),
    Schema.Struct({
      type: Schema.Literal('screenshot'),
      fullPage: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
      }),
      quality: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
        }),
      ),
      viewport: Schema.optionalKey(
        Schema.Struct({
          width: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The width of the viewport in pixels',
          }),
          height: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The height of the viewport in pixels',
          }),
        }),
      ),
    }),
    Schema.Struct({
      type: Schema.Literal('json'),
      schema: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
        }),
      ),
      prompt: Schema.optionalKey(
        Schema.String.annotate({ description: 'The prompt to use for the JSON output' }),
      ),
      checkPromptInjection: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Deprecated: use the top-level `checkPromptInjection` scrape option, which this value is merged into. Defaults to false.',
        jsonSchemaDeprecated: true,
      }),
    }),
    Schema.Struct({
      type: Schema.Literal('changeTracking'),
      modes: Schema.optionalKey(
        Schema.Array(Schema.Literals(['git-diff', 'json'])).annotate({
          description:
            "The mode to use for change tracking. 'git-diff' provides a detailed diff, and 'json' compares extracted JSON data.",
        }),
      ),
      schema: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            "Schema for JSON extraction when using 'json' mode. Defines the structure of data to extract and compare. Must conform to [JSON Schema](https://json-schema.org/).",
        }),
      ),
      prompt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Prompt to use for change tracking when using 'json' mode. If not provided, the default prompt will be used.",
        }),
      ),
      tag: Schema.NullOr(Schema.String)
        .pipe(Schema.withDecodingDefault(Effect.succeed(null)))
        .annotate({
          description:
            'Tag to use for change tracking. Tags can separate change tracking history into separate "branches", where change tracking with a specific tagwill only compare to scrapes made in the same tag. If not provided, the default tag (null) will be used.',
        }),
    }),
    Schema.Struct({ type: Schema.Literal('branding') }),
    Schema.Struct({ type: Schema.Literal('product') }),
    Schema.Struct({ type: Schema.Literal('menu') }),
    Schema.Struct({ type: Schema.Literal('audio') }).annotate({
      description:
        'Extract audio (MP3) from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
    }),
    Schema.Struct({ type: Schema.Literal('video') }).annotate({
      description:
        'Extract best-quality video from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
    }),
    Schema.Struct({
      type: Schema.Literal('question'),
      question: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({
        description: 'The question to answer about the page. Maximum 10,000 characters.',
      }),
    }).annotate({
      description:
        'Ask a natural-language question about the page. Returns the answer in the response `answer` field.',
    }),
    Schema.Struct({
      type: Schema.Literal('highlights'),
      query: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({
        description: 'The text-selection query to run against the page. Maximum 10,000 characters.',
      }),
    }).annotate({
      description:
        'Find relevant source text from the page. Returns the selected text in the response `highlights` field.',
    }),
  ]),
).annotate({
  description:
    "Output formats to include in the response. You can specify one or more formats, either as strings (e.g., `'markdown'`) or as objects with additional options (e.g., `{ type: 'json', schema: {...} }`). Some formats require specific options to be set. Example: `['markdown', { type: 'json', schema: {...} }]`.",
})

export type Formats = Schema.Schema.Type<typeof FormatsSchema>

export const RedactPIIEntitySchema = Schema.Literals([
  'PERSON',
  'EMAIL',
  'PHONE',
  'LOCATION',
  'FINANCIAL',
  'SECRET',
]).annotate({ description: 'Public PII entity buckets supported by Firecrawl redaction.' })

export type RedactPIIEntity = Schema.Schema.Type<typeof RedactPIIEntitySchema>

export const RedactPIIOptionsSchema = Schema.StructWithRest(
  Schema.Struct({
    mode: Schema.Literals(['accurate', 'aggressive', 'fast'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('accurate')))
      .annotate({
        description:
          'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
      }),
    entities: Schema.optionalKey(
      Schema.Array(RedactPIIEntitySchema).annotate({
        description:
          'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
      }),
    ),
    replaceStyle: Schema.Literals(['tag', 'mask', 'remove'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('tag')))
      .annotate({
        description:
          '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
      }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['mode', 'entities', 'replaceStyle'].includes(key)),
    ),
  )
  .annotate({ description: 'Tuning options for PII redaction.' })

export type RedactPIIOptions = Schema.Schema.Type<typeof RedactPIIOptionsSchema>

export const ThreatProtectionOverrideSchema = Schema.Struct({
  mode: Schema.optionalKey(
    Schema.Literals(['off', 'normal']).annotate({
      description:
        'URL scanning mode for this request. `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
    }),
  ),
  riskScoreThreshold: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ).annotate({
      description:
        'Normalized risk score (0–100) at or above which a classifier verdict blocks the URL. Lower is stricter.',
      jsonSchemaExamples: [75],
    }),
  ),
  blacklist: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(1000))
      .annotate({
        description:
          'Domains to always block, as plain domains (`example.com`) or wildcard globs (`*.example.com`). No protocol, path, or port.',
      }),
  ),
  whitelist: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(1000))
      .annotate({
        description:
          'Domains to always allow, as plain domains or wildcard globs. Wins over every other rule.',
      }),
  ),
  blockedTlds: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(1000))
      .annotate({
        description:
          'Top-level domains to block outright, lowercase without the leading dot (e.g. `zip`).',
      }),
  ),
  failurePolicy: Schema.optionalKey(
    Schema.Literals(['open', 'closed']).annotate({
      description:
        "What to do when the classifier can't be reached: `closed` blocks the request, `open` allows it.",
    }),
  ),
}).annotate({
  description:
    "Per-request [Threat Protection](https://docs.firecrawl.dev/features/threat-protection) override. Fields you provide replace the corresponding fields of your organization's policy for this request only; omitted fields keep their organization-level values. Requires Threat Protection to be enabled for your team (enterprise feature) — otherwise the request is rejected with a 403. If your organization has disabled request overrides, any request that includes this object is rejected with a 403. If Threat Protection is enforced for your team, `mode` may not be set to `off`.",
})

export type ThreatProtectionOverride = Schema.Schema.Type<typeof ThreatProtectionOverrideSchema>

export const ScrapeOptionsSchema = Schema.Struct({
  formats: Schema.optionalKey(FormatsSchema),
  onlyMainContent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'Only return the main content of the page excluding headers, navs, footers, etc. This is a deterministic HTML-level filter applied before markdown is generated; no LLM is involved.',
  }),
  onlyCleanContent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate(
    {
      description:
        "Beta. Run an additional LLM-based pass over the generated markdown to remove residual boilerplate that `onlyMainContent` can miss (cookie banners, ad blocks, social share widgets, breadcrumbs, newsletter signups, comment sections, related-article lists). Headings, lists, tables, code blocks, image references, and inline links are preserved. Can be combined with `onlyMainContent` (the most common setup) or used on its own. Skipped with a warning when the markdown exceeds the cleaning model's output token limit (the original markdown is preserved). Not supported on zero-data-retention requests.",
    },
  ),
  includeTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tags to include in the output.' }),
  ),
  excludeTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tags to exclude from the output.' }),
  ),
  maxAge: Schema.Number.check(Schema.isInt())
    .pipe(Schema.withDecodingDefault(Effect.succeed(172800000)))
    .annotate({
      description:
        'Returns a cached version of the page if it is younger than this age in milliseconds. If a cached version of the page is older than this value, the page will be scraped. If you do not need extremely fresh data, enabling this can speed up your scrapes by 500%. Defaults to 2 days.',
    }),
  minAge: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'When set, the request only checks the cache and never triggers a fresh scrape. The value is in milliseconds and specifies the minimum age the cached data must be. If matching cached data exists, it is returned instantly. If no cached data is found, a 404 with error code SCRAPE_NO_CACHED_DATA is returned. Set to 1 to accept any cached data regardless of age.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Headers to send with the request. Can be used to send cookies, user-agent, etc.',
    }),
  ),
  waitFor: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(60000))
    .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
    .annotate({
      description:
        "Specify a delay in milliseconds before fetching the content, allowing the page sufficient time to load. This waiting time is in addition to Firecrawl's smart wait feature.",
    }),
  mobile: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'Set to true if you want to emulate scraping from a mobile device. Useful for testing responsive pages and taking mobile screenshots.',
  }),
  skipTlsVerification: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Skip TLS certificate verification when making requests.' }),
  timeout: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1000),
    Schema.isLessThanOrEqualTo(300000),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(60000)))
    .annotate({
      description:
        'Timeout in milliseconds for the request. Minimum is 1000 (1 second). Default is 60000 (60 seconds). Maximum is 300000 (300 seconds).',
    }),
  parsers: Schema.Array(
    Schema.Union([
      Schema.Literals(['pdf', 'image']).annotate({
        description:
          'Shorthand for a parser object with default options. `"pdf"` is the same as `{ "type": "pdf" }`.',
      }),
      Schema.StructWithRest(
        Schema.Struct({
          type: Schema.Literal('pdf'),
          mode: Schema.Literals(['fast', 'auto', 'ocr'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
            .annotate({
              description:
                'PDF parsing mode. "fast": text-based extraction only (embedded text, fastest). "auto" (default): attempts fast extraction first, falls back to OCR if needed. "ocr": forces OCR parsing on every page.',
            }),
          maxPages: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            ).annotate({
              description:
                'Maximum number of pages to parse from the PDF. Must be a positive integer up to 10000.',
            }),
          ),
          pages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
          }),
          blocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
          }),
          pageMarkers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['type', 'mode', 'maxPages', 'pages', 'blocks', 'pageMarkers'].includes(key),
          ),
        ),
      ),
      Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('image') }), [
        Schema.Record(Schema.String, Schema.Unknown),
      ])
        .check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['type'].includes(key))),
        )
        .annotate({
          description:
            'Image OCR parser. It has no options. The PDF options (`mode`, `maxPages`, `pages`, `blocks`, `pageMarkers`) do not apply to images.',
        }),
    ]),
  )
    .pipe(Schema.withDecodingDefault(Effect.succeed(['pdf', 'image'])))
    .annotate({
      description:
        'Controls how files are processed during scraping. Each item is a parser name (`"pdf"` or `"image"`) or a parser object. Both parsers are on by default.\n\n - **pdf**: PDF content is extracted and converted to markdown format, with billing based on the number of pages (1 credit per page).\n - **image**: Raster images (PNG, JPEG, JPEG 2000, TIFF, GIF, BMP, WebP, AVIF) are OCR\'d as one-page documents and converted to markdown. SVG and HEIC are not supported.\n\nIf you pass a list, parsers that are not in the list are off. For example, `["pdf"]` turns off image OCR, so image URLs fail as unsupported files. When an empty array is passed, the PDF file is returned in base64 encoding with a flat rate of 1 credit for the entire PDF.',
    }),
  actions: Schema.Array(
    Schema.Union([
      Schema.Union([
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Literal('wait').annotate({
              description: 'Wait for a specified amount of milliseconds',
            }),
            milliseconds: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
            ).annotate({ description: 'Number of milliseconds to wait' }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type', 'milliseconds'].includes(key)),
          ),
        ),
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.Literal('wait').annotate({
              description: 'Wait for a specific element to appear',
            }),
            selector: Schema.String.annotate({
              description: 'CSS selector to wait for',
              jsonSchemaExamples: ['#my-element'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['type', 'selector'].includes(key)),
          ),
        ),
      ]),
      Schema.Struct({
        type: Schema.Literal('screenshot').annotate({
          description:
            "Take a screenshot. The links will be in the response's `actions.screenshots` array.",
        }),
        fullPage: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description:
            'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
        }),
        quality: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
          }),
        ),
        viewport: Schema.optionalKey(
          Schema.Struct({
            width: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The width of the viewport in pixels',
            }),
            height: Schema.Number.check(Schema.isInt()).annotate({
              description: 'The height of the viewport in pixels',
            }),
          }),
        ),
      }),
      Schema.Struct({
        type: Schema.Literal('click').annotate({ description: 'Click on an element' }),
        selector: Schema.String.annotate({
          description: 'Query selector to find the element by',
          jsonSchemaExamples: ['#load-more-button'],
        }),
        all: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description:
            'Clicks all elements matched by the selector, not just the first one. Does not throw an error if no elements match the selector.',
        }),
      }),
      Schema.Struct({
        type: Schema.Literal('write').annotate({
          description:
            "Write text into an input field, text area, or contenteditable element. Note: You must first focus the element using a 'click' action before writing. The text will be typed character by character to simulate keyboard input.",
        }),
        text: Schema.String.annotate({
          description: 'Text to type',
          jsonSchemaExamples: ['Hello, world!'],
        }),
      }),
      Schema.Struct({
        type: Schema.Literal('press').annotate({ description: 'Press a key on the page' }),
        key: Schema.String.annotate({ description: 'Key to press', jsonSchemaExamples: ['Enter'] }),
      }).annotate({
        description:
          'Press a key on the page. See https://asawicki.info/nosense/doc/devices/keyboard/key_codes.html for key codes.',
      }),
      Schema.Struct({
        type: Schema.Literal('scroll').annotate({
          description: 'Scroll the page or a specific element',
        }),
        direction: Schema.Literals(['up', 'down'])
          .pipe(Schema.withDecodingDefault(Effect.succeed('down')))
          .annotate({ description: 'Direction to scroll' }),
        selector: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Query selector for the element to scroll',
            jsonSchemaExamples: ['#my-element'],
          }),
        ),
      }),
      Schema.Struct({
        type: Schema.Literal('scrape').annotate({
          description: 'Scrape the current page content, returns the url and the html.',
        }),
      }),
      Schema.Struct({
        type: Schema.Literal('executeJavascript').annotate({
          description: 'Execute JavaScript code on the page',
        }),
        script: Schema.String.annotate({
          description: 'JavaScript code to execute',
          jsonSchemaExamples: ["document.querySelector('.button').click();"],
        }),
      }),
      Schema.Struct({
        type: Schema.Literal('pdf').annotate({
          description:
            'Generate a PDF of the current page. The PDF will be returned in the `actions.pdfs` array of the response.',
        }),
        format: Schema.Literals([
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
        ])
          .pipe(Schema.withDecodingDefault(Effect.succeed('Letter')))
          .annotate({ description: 'The page size of the resulting PDF' }),
        landscape: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
          description: 'Whether to generate the PDF in landscape orientation',
        }),
        scale: Schema.Number.pipe(Schema.withDecodingDefault(Effect.succeed(1))).annotate({
          description: 'The scale multiplier of the resulting PDF',
        }),
      }),
    ]),
  ).annotate({ description: 'Actions to perform on the page before grabbing the content' }),
  location: Schema.Struct({
    country: Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/))
      .pipe(Schema.withDecodingDefault(Effect.succeed('US')))
      .annotate({ description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')" }),
    languages: Schema.optionalKey(
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['en-US'] })).annotate({
        description:
          'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
      }),
    ),
  }).annotate({
    description:
      "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
  }),
  removeBase64Images: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description:
      "Removes all base 64 images from the markdown output, which may be overwhelmingly long. This does not affect html or rawHtml formats. The image's alt text remains in the output, but the URL is replaced with a placeholder.",
  }),
  blockAds: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Enables ad-blocking and cookie popup blocking.',
  }),
  proxy: Schema.Literals(['basic', 'enhanced', 'auto'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
    .annotate({
      description:
        'Specifies the type of proxy to use.\n\n - **basic**: Proxies for scraping sites with none to basic anti-bot solutions. Fast and usually works.\n - **enhanced**: Enhanced proxies for scraping sites with advanced anti-bot solutions. Slower, but more reliable on certain sites. Billed at the same credit cost as basic.\n - **auto**: Firecrawl will automatically retry scraping with enhanced proxies if the basic proxy fails. Enhanced proxies carry no credit surcharge, so either way only the regular cost is billed.',
    }),
  storeInCache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description:
      'If true, the page will be stored in the Firecrawl index and cache. Setting this to false is useful if your scraping activity may have data protection concerns. Using some parameters associated with sensitive scraping (e.g. actions, headers) will force this parameter to be false.',
  }),
  lockdown: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "If true, serves the request from Firecrawl's cache only and never makes an outbound request to the target URL. Designed for compliance-constrained or air-gapped environments where the scrape request itself could leak sensitive information. On cache miss, returns a 404 with error code SCRAPE_LOCKDOWN_CACHE_MISS (the URL is never logged on miss). Lockdown requests are treated as zero data retention. Default maxAge is extended to 2 years so existing cached pages remain eligible. Billed at 5 credits on hit, 1 credit on cache miss.",
  }),
  checkPromptInjection: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'When enabled, scans the page content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. Works with any format except rawBase64. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the scrape continues with a warning and the check is not billed.',
  }),
  redactPII: Schema.Union([Schema.Boolean, RedactPIIOptionsSchema])
    .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
    .annotate({
      description:
        'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
    }),
  profile: Schema.Struct({
    name: Schema.String.check(
      Schema.makeFilter((input) => [...input].length >= 1, {
        expected: 'a string of at least 1 character',
      }),
      Schema.makeFilter((input) => [...input].length <= 128, {
        expected: 'a string of at most 128 characters',
      }),
    ).annotate({
      description:
        'A name for the profile. Scrapes with the same name share browser state (cookies, localStorage, sessions).',
    }),
    saveChanges: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
      description:
        'When true, browser state is saved back to the profile when the interact session stops. Set to false to load existing data without writing. Only one saving session is allowed at a time.',
    }),
  }).annotate({
    description:
      'Enable persistent browser storage across scrape and interact sessions. Pass a profile when scraping to preserve cookies, localStorage, and session data. Sessions with the same profile name share browser state.',
  }),
  threatProtection: Schema.optionalKey(ThreatProtectionOverrideSchema),
  auditMetadata: Schema.optionalKey(AuditMetadataSchema),
})

export type ScrapeOptions = Schema.Schema.Type<typeof ScrapeOptionsSchema>

export const MonitorTargetSchema = Schema.Union([
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Optional stable ID for this target. Generated if omitted.',
      }),
    ),
    type: Schema.Literal('scrape'),
    urls: Schema.Array(
      Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    ).check(Schema.isMinLength(1)),
    scrapeOptions: Schema.optionalKey(ScrapeOptionsSchema),
  }),
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Optional stable ID for this target. Generated if omitted.',
      }),
    ),
    type: Schema.Literal('crawl'),
    url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
    crawlOptions: Schema.optionalKey(
      Schema.Struct({}).annotate({
        description:
          'Crawl options such as `limit`, `maxDepth`, `includePaths`, and `excludePaths`.',
      }),
    ),
    scrapeOptions: Schema.optionalKey(ScrapeOptionsSchema),
  }),
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.check(Schema.isUUID()).annotate({
        description: 'Optional stable ID for this target. Generated if omitted.',
      }),
    ),
    type: Schema.Literal('search'),
    queries: Schema.Array(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 256, {
          expected: 'a string of at most 256 characters',
        }),
      ),
    )
      .check(Schema.isMinLength(1), Schema.isMaxLength(12))
      .annotate({ description: 'Search queries to run on each check (1-12).' }),
    searchWindow: Schema.Literals(['5m', '15m', '1h', '6h', '24h', '7d'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('24h')))
      .annotate({
        description: 'Recency filter — only consider results published within this window.',
      }),
    maxResults: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(50),
    )
      .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
      .annotate({
        description:
          'Total results to evaluate per check, merged and deduped across all queries (a combined cap, not per-query).',
      }),
    includeDomains: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isMaxLength(50))
        .annotate({ description: 'Optional. Restrict results to these domains.' }),
    ),
    excludeDomains: Schema.optionalKey(
      Schema.Array(Schema.String)
        .check(Schema.isMaxLength(50))
        .annotate({ description: 'Optional. Drop results from these domains.' }),
    ),
  }).annotate({
    description:
      "Runs web search queries on each check and alerts on new results that match the monitor's goal. Requires a non-empty top-level `goal` on the monitor unless `judgeEnabled` is `false`.",
  }),
])

export type MonitorTarget = Schema.Schema.Type<typeof MonitorTargetSchema>

export const MonitorCreateRequestSchema = Schema.Struct({
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 256, {
      expected: 'a string of at most 256 characters',
    }),
  ),
  schedule: MonitorScheduleSchema,
  webhook: Schema.optionalKey(MonitorWebhookSchema),
  notification: Schema.optionalKey(MonitorNotificationSchema),
  targets: Schema.Array(MonitorTargetSchema).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  retentionDays: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(365),
  ).pipe(Schema.withDecodingDefault(Effect.succeed(30))),
  goal: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ).annotate({
      description:
        'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
    }),
  ),
  judgeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
    }),
  ),
})

export type MonitorCreateRequest = Schema.Schema.Type<typeof MonitorCreateRequestSchema>

export const MonitorUpdateRequestSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 256, {
        expected: 'a string of at most 256 characters',
      }),
    ),
  ),
  schedule: Schema.optionalKey(MonitorScheduleSchema),
  webhook: Schema.optionalKey(MonitorWebhookSchema),
  notification: Schema.optionalKey(MonitorNotificationSchema),
  targets: Schema.optionalKey(
    Schema.Array(MonitorTargetSchema).check(Schema.isMinLength(1), Schema.isMaxLength(50)),
  ),
  retentionDays: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(365),
    ),
  ),
  goal: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 2000, {
          expected: 'a string of at most 2000 characters',
        }),
      ),
    ).annotate({
      description:
        'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
    }),
  ),
  judgeEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
    }),
  ),
  status: Schema.optionalKey(Schema.Literals(['active', 'paused'])),
}).annotate({ description: 'Partial monitor update payload. Include at least one field.' })

export type MonitorUpdateRequest = Schema.Schema.Type<typeof MonitorUpdateRequestSchema>

export const MonitorSummarySchema = Schema.Struct({
  totalPages: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  same: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  changed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  new: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  removed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  error: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type MonitorSummary = Schema.Schema.Type<typeof MonitorSummarySchema>

export const MonitorSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  name: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['active', 'paused', 'deleted'])),
  schedule: Schema.optionalKey(
    Schema.Struct({
      cron: Schema.optionalKey(Schema.String),
      timezone: Schema.optionalKey(Schema.String),
    }),
  ),
  nextRunAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  lastRunAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  currentCheckId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  targets: Schema.optionalKey(Schema.Array(MonitorTargetSchema)),
  webhook: Schema.optionalKey(MonitorWebhookSchema),
  notification: Schema.optionalKey(MonitorNotificationSchema),
  retentionDays: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  estimatedCreditsPerMonth: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Upper-bound monthly credit estimate. When judging is enabled, actual usage may be lower because judge credits are only charged for changed pages that are judged.',
    }),
  ),
  lastCheckSummary: Schema.optionalKey(MonitorSummarySchema),
  goal: Schema.optionalKey(Schema.NullOr(Schema.String)),
  judgeEnabled: Schema.optionalKey(Schema.Boolean),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type Monitor = Schema.Schema.Type<typeof MonitorSchema>

export const MonitorCheckSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  monitorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  status: Schema.optionalKey(
    Schema.Literals([
      'queued',
      'running',
      'completed',
      'failed',
      'partial',
      'skipped_overlap',
      'skipped_no_credits',
    ]),
  ),
  trigger: Schema.optionalKey(Schema.Literals(['scheduled', 'manual'])),
  scheduledFor: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  startedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  finishedAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
  estimatedCredits: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Upper-bound credits reserved for this check before Firecrawl knows how many pages changed and require judging.',
    }),
  ),
  reservedCredits: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  actualCredits: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Final credits charged for this check after scrapes, crawls, and any changed-page judge calls complete.',
    }),
  ),
  billingStatus: Schema.optionalKey(Schema.String),
  summary: Schema.optionalKey(MonitorSummarySchema),
  targetResults: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.Unknown))),
  notificationStatus: Schema.optionalKey(Schema.NullOr(Schema.Struct({}))),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type MonitorCheck = Schema.Schema.Type<typeof MonitorCheckSchema>

export const MonitorPageJudgmentSchema = Schema.NullOr(
  Schema.Struct({
    meaningful: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Whether the changed page is meaningful for the monitor goal.',
      }),
    ),
    confidence: Schema.optionalKey(Schema.Literals(['high', 'medium', 'low'])),
    reason: Schema.optionalKey(Schema.String),
    meaningfulChanges: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          type: Schema.optionalKey(Schema.Literals(['added', 'removed', 'changed'])),
          before: Schema.optionalKey(Schema.NullOr(Schema.String)),
          after: Schema.optionalKey(Schema.NullOr(Schema.String)),
          reason: Schema.optionalKey(Schema.String),
        }),
      ).annotate({
        description: 'Goal-relevant changes selected by the judge from the page diff.',
      }),
    ),
  }),
)

export type MonitorPageJudgment = Schema.Schema.Type<typeof MonitorPageJudgmentSchema>

export const MonitorCheckPageSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  targetId: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  status: Schema.optionalKey(Schema.Literals(['same', 'new', 'changed', 'removed', 'error'])),
  previousScrapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  currentScrapeId: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isUUID()))),
  statusCode: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  error: Schema.optionalKey(Schema.NullOr(Schema.String)),
  metadata: Schema.optionalKey(
    Schema.NullOr(Schema.Struct({})).annotate({
      description:
        'Extra per-page metadata. For search monitors this includes `searchStatus`, the finer-grained search disposition behind the top-level `status`: `alert` (maps to `new`), `already_seen`, `watching`, `ignored` (all map to `same`), or `skipped` (maps to `error`).',
    }),
  ),
  judgment: Schema.optionalKey(MonitorPageJudgmentSchema),
  diff: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        text: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Unified markdown diff. Present on markdown-only and mixed-mode monitors.',
          }),
        ),
        json: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              'For markdown-only monitors, a parseDiff AST `{ files: [...] }`. For JSON-extraction (and mixed-mode) monitors, a per-field `{ previous, current }` map keyed by the JSON path into the extraction (e.g. `plans[0].price`).',
          }),
        ),
      }),
    ).annotate({
      description:
        "Inline diff artifact when the page changed. The shape depends on what the monitor's scrapeOptions.formats asked for. Markdown-only monitors populate both `text` (unified diff) and `json` (parseDiff AST). JSON-extraction monitors populate `json` as a per-field `{previous, current}` map keyed by JSON path. Mixed-mode monitors (`changeTracking` with both `json` and `git-diff` modes) populate both `text` (markdown sidecar) and `json` (per-field diff).",
    }),
  ),
  snapshot: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        json: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description:
              "The full structured JSON extracted on this run, matching the schema/prompt declared on the target's `changeTracking` format.",
          }),
        ),
      }),
    ).annotate({
      description:
        'Snapshot of the current JSON extraction at this run. Present on JSON-extraction and mixed-mode monitors; absent for markdown-only monitors.',
    }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
})

export type MonitorCheckPage = Schema.Schema.Type<typeof MonitorCheckPageSchema>

export const MonitorResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(MonitorSchema),
})

export type MonitorResponse = Schema.Schema.Type<typeof MonitorResponseSchema>

export const MonitorListResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(Schema.Array(MonitorSchema)),
})

export type MonitorListResponse = Schema.Schema.Type<typeof MonitorListResponseSchema>

export const MonitorRunResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
  data: Schema.optionalKey(MonitorCheckSchema),
})

export type MonitorRunResponse = Schema.Schema.Type<typeof MonitorRunResponseSchema>

export const MonitorCheckListResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(Schema.Array(MonitorCheckSchema)),
})

export type MonitorCheckListResponse = Schema.Schema.Type<typeof MonitorCheckListResponseSchema>

export const MonitorCheckDetailResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description: 'URL to fetch the next page of monitor check page results, if any.',
    }),
  ),
  data: Schema.optionalKey(
    (() => {
      const M0 = MonitorCheckSchema
      const M1 = Schema.Struct({
        pages: Schema.optionalKey(Schema.Array(MonitorCheckPageSchema)),
        next: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'URL to fetch the next page of monitor check page results, if any.',
          }),
        ),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
})

export type MonitorCheckDetailResponse = Schema.Schema.Type<typeof MonitorCheckDetailResponseSchema>

export const ParseFormatsSchema = Schema.Array(
  Schema.Union([
    Schema.Struct({ type: Schema.Literal('markdown') }),
    Schema.Struct({ type: Schema.Literal('summary') }),
    Schema.Struct({ type: Schema.Literal('html') }),
    Schema.Struct({ type: Schema.Literal('rawHtml') }),
    Schema.Struct({ type: Schema.Literal('links') }),
    Schema.Struct({ type: Schema.Literal('images') }),
    Schema.Struct({
      type: Schema.Literal('json'),
      schema: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
        }),
      ),
      prompt: Schema.optionalKey(
        Schema.String.annotate({ description: 'The prompt to use for the JSON output' }),
      ),
    }),
  ]),
).annotate({
  description:
    'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
})

export type ParseFormats = Schema.Schema.Type<typeof ParseFormatsSchema>

export const ParseOptionsSchema = Schema.Struct({
  formats: Schema.optionalKey(ParseFormatsSchema),
  onlyMainContent: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Only return the main content of the page excluding headers, navs, footers, etc.',
  }),
  includeTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tags to include in the output.' }),
  ),
  excludeTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Tags to exclude from the output.' }),
  ),
  headers: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Headers to send when additional network requests are required.',
    }),
  ),
  timeout: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(300000))
    .pipe(Schema.withDecodingDefault(Effect.succeed(30000)))
    .annotate({
      description:
        'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
    }),
  parsers: Schema.Array(
    Schema.Union([
      Schema.StructWithRest(
        Schema.Struct({
          type: Schema.Literal('pdf'),
          mode: Schema.Literals(['fast', 'auto', 'ocr'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto')))
            .annotate({
              description:
                'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
            }),
          maxPages: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            ).annotate({ description: 'Maximum number of pages to parse from the PDF.' }),
          ),
          pages: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
          }),
          blocks: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
          }),
          pageMarkers: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
          }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            ['type', 'mode', 'maxPages', 'pages', 'blocks', 'pageMarkers'].includes(key),
          ),
        ),
      ),
    ]),
  ).annotate({
    description: 'Controls file parser behavior when relevant (for example PDF parser mode).',
  }),
  skipTlsVerification: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({ description: 'Skip TLS certificate verification when making requests.' }),
  removeBase64Images: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(true)),
  ).annotate({
    description: 'Remove base64-encoded images from output and keep alt text placeholders.',
  }),
  blockAds: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
    description: 'Enable ad and cookie popup blocking.',
  }),
  checkPromptInjection: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
  }),
  redactPII: Schema.Union([Schema.Boolean, RedactPIIOptionsSchema])
    .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
    .annotate({
      description:
        'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
    }),
  proxy: Schema.optionalKey(
    Schema.Literals(['basic', 'auto']).annotate({
      description: 'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
    }),
  ),
  origin: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('api'))).annotate({
    description: 'Origin identifier for analytics and logging.',
  }),
  integration: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ description: 'Optional integration identifier.' }),
  ),
  auditMetadata: Schema.optionalKey(AuditMetadataSchema),
  zeroDataRetention: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
  }),
}).annotate({
  description: 'Optional parse options sent as JSON in the multipart `options` field.',
})

export type ParseOptions = Schema.Schema.Type<typeof ParseOptionsSchema>

export const DiscoveredToolSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The tool's identifier, formatted as `provider/capability`. Omitted when `toolDetail` is `compact`.",
    }),
  ),
  provider: Schema.String.annotate({ description: 'The catalogued provider.' }),
  capability: Schema.String.annotate({ description: 'The provider-relative capability.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Human-readable name of the tool. Omitted when `toolDetail` is `compact`.',
    }),
  ),
  description: Schema.String.annotate({
    description: 'Human-readable description of what the tool does.',
  }),
  creditsCost: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description:
        'Credits charged per execution of this tool. Omitted when `toolDetail` is `compact`.',
    }),
  ),
  perRecord: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether `creditsCost` is charged per record returned rather than per call. Omitted when `toolDetail` is `compact`.',
    }),
  ),
  options: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(Schema.String.annotate({ description: 'The option name.' })),
        type: Schema.optionalKey(
          Schema.String.annotate({ description: "The option's data type." }),
        ),
      }),
    ).annotate({
      description: "The capability's accepted options. Present only when `toolDetail` is `full`.",
    }),
  ),
  response: Schema.optionalKey(
    Schema.Struct({
      about: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Human-readable description of the response payload.',
        }),
      ),
      key: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The key under which the primary payload is returned, when applicable.',
        }),
      ),
      fields: Schema.optionalKey(
        Schema.Array(Schema.Unknown).annotate({ description: "The response's documented fields." }),
      ),
    }).annotate({
      description:
        "Description of the shape of a successful response's `data`. Present only when `toolDetail` is `full`.",
    }),
  ),
  matchedBy: Schema.optionalKey(
    Schema.Array(Schema.Literals(['semantic', 'domain'])).annotate({
      description: 'Why this tool was surfaced. Omitted when `toolDetail` is `compact`.',
    }),
  ),
  matchedUrls: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'URLs whose domain matched this tool, when matched by domain. Omitted when `toolDetail` is `compact`.',
    }),
  ),
}).annotate({
  description:
    'A catalogued provider tool discovered via Alexandria, semantic search, or domain matching. The `toolDetail` request parameter sets which fields appear: `compact` returns only `provider`, `capability`, and `description`; `summary` adds the other fields except `options` and `response`; `full` also adds `options`, `response`, and `examples`.',
})

export type DiscoveredTool = Schema.Schema.Type<typeof DiscoveredToolSchema>

export const ScrapeResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(
    Schema.Struct({
      markdown: Schema.optionalKey(Schema.String),
      pages: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.Struct({
              pageNumber: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: '1-based physical PDF page number.',
                }),
              ),
              markdown: Schema.optionalKey(Schema.String),
            }),
          ),
        ).annotate({
          description:
            'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
        }),
      ),
      blocks: Schema.optionalKey(
        Schema.NullOr(
          Schema.Array(
            Schema.Struct({
              pageNumber: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: '1-based physical PDF page number.',
                }),
              ),
              width: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({
                  description:
                    'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                }),
              ),
              height: Schema.optionalKey(
                Schema.NullOr(Schema.Number).annotate({
                  description: 'Page render height in px. Null for pages that never rendered.',
                }),
              ),
              status: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Page-level rollup: ok | partial | failed.',
                }),
              ),
              items: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Stable within a response: p<page>.b<index in reading order>.',
                      }),
                    ),
                    type: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                      }),
                    ),
                    label: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Raw layout-model label, passthrough for forward compatibility.',
                      }),
                    ),
                    bbox: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Array(Schema.Number).check(Schema.isBetweenLength(4, 4)),
                      ).annotate({
                        description:
                          '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                      }),
                    ),
                    content: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'Markdown fragment this block contributed to the document markdown.',
                      }),
                    ),
                    markdownSpan: Schema.optionalKey(
                      Schema.NullOr(
                        Schema.Array(Schema.Number.check(Schema.isInt())).check(
                          Schema.isBetweenLength(2, 2),
                        ),
                      ).annotate({
                        description:
                          "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                      }),
                    ),
                    readingOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    source: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description:
                          'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                      }),
                    ),
                    confidence: Schema.optionalKey(
                      Schema.Struct({
                        layout: Schema.optionalKey(
                          Schema.NullOr(Schema.Number).annotate({
                            description:
                              'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                          }),
                        ),
                        ocr: Schema.optionalKey(
                          Schema.NullOr(Schema.Number).annotate({
                            description:
                              'Text confidence when the source path provides one; null otherwise.',
                          }),
                        ),
                      }),
                    ),
                  }),
                ),
              ),
            }),
          ),
        ).annotate({
          description:
            'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
        }),
      ),
      summary: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Summary of the page if `summary` is in `formats`',
        }),
      ),
      html: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Cleaned HTML of the page if `html` is in `formats`. Removes `<script>`, `<style>`, `<noscript>`, `<meta>`, and `<head>` tags; converts relative URLs to absolute; resolves responsive image `srcset` to the largest version. Respects `onlyMainContent`, `includeTags`, and `excludeTags` filters.',
        }),
      ),
      rawHtml: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The exact, unmodified HTML as received from the page if `rawHtml` is in `formats`. No cleaning or filtering is applied.',
        }),
      ),
      rawBase64: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
        }),
      ),
      screenshot: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Screenshot of the page if `screenshot` is in `formats`. Screenshots expire after 24 hours and can no longer be downloaded.',
        }),
      ),
      audio: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
        }),
      ),
      video: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
        }),
      ),
      answer: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Natural-language answer to the question supplied via the `question` format. Only present if a `question` format object was included in `formats`.',
        }),
      ),
      highlights: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Relevant source text selected by the `highlights` format. Only present if a `highlights` format object was included in `formats`.',
        }),
      ),
      links: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of links on the page if `links` is in `formats`',
        }),
      ),
      attributes: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            selector: Schema.optionalKey(Schema.String),
            attribute: Schema.optionalKey(Schema.String),
            values: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ).annotate({
          description:
            'Attribute values extracted by the `attributes` format. Only present if an `attributes` format object was included in `formats`.',
        }),
      ),
      actions: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            screenshots: Schema.optionalKey(
              Schema.Array(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
              ).annotate({
                description:
                  'Screenshot URLs, in the same order as the screenshot actions provided.',
              }),
            ),
            scrapes: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  url: Schema.optionalKey(Schema.String),
                  html: Schema.optionalKey(Schema.String),
                }),
              ).annotate({
                description: 'Scrape contents, in the same order as the scrape actions provided.',
              }),
            ),
            javascriptReturns: Schema.optionalKey(
              Schema.Array(
                Schema.Struct({
                  type: Schema.optionalKey(Schema.String),
                  value: Schema.optionalKey(Schema.Unknown),
                }),
              ).annotate({
                description:
                  'JavaScript return values, in the same order as the executeJavascript actions provided.',
              }),
            ),
            pdfs: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'PDFs generated, in the same order as the pdf actions provided.',
              }),
            ),
          }),
        ).annotate({
          description:
            'Results of the actions specified in the `actions` parameter. Only present if the `actions` parameter was provided in the request',
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Struct({
          title: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description: 'Title extracted from the page, can be a string or array of strings',
            }),
          ),
          description: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description:
                'Description extracted from the page, can be a string or array of strings',
            }),
          ),
          language: Schema.optionalKey(
            Schema.NullOr(Schema.Union([Schema.String, Schema.Array(Schema.String)])).annotate({
              description: 'Language extracted from the page, can be a string or array of strings',
            }),
          ),
          sourceURL: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description:
                "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The final URL of the page after all redirects have been followed.',
            }),
          ),
          keywords: Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description: 'Keywords extracted from the page, can be a string or array of strings',
            }),
          ),
          ogLocaleAlternate: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Alternative locales for the page',
            }),
          ),
          '<any other metadata> ': Schema.optionalKey(
            Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
              description:
                'Other metadata extracted from HTML, can be a string or array of strings',
            }),
          ),
          statusCode: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The status code of the page',
            }),
          ),
          numPages: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
            }),
          ),
          totalPages: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
            }),
          ),
          contentType: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The content type (MIME type) of the page, e.g. text/html, application/pdf',
            }),
          ),
          error: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({ description: 'The error message of the page' }),
          ),
          concurrencyLimited: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether this scrape was throttled due to team concurrency limits',
            }),
          ),
          concurrencyQueueDurationMs: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
            }),
          ),
          provider: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                Schema.String.annotate({ description: 'The provider that returned the data.' }),
              ),
              creditsCost: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({
                  description: 'What that access cost, in credits.',
                }),
              ),
              steps: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    provider: Schema.optionalKey(Schema.String),
                    status: Schema.optionalKey(Schema.Literals(['matched', 'not_found', 'error'])),
                    creditsCost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  }),
                ).annotate({ description: 'Each provider tried, in order.' }),
              ),
            }).annotate({ description: 'Set when a third-party data provider served the URL.' }),
          ),
        }),
      ),
      warning: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Can be displayed when using LLM Extraction. Warning message will let you know any issues with the extraction.',
        }),
      ),
      changeTracking: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            previousScrapeAt: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ).annotate({
                description:
                  'The timestamp of the previous scrape that the current page is being compared against. Null if no previous scrape exists.',
              }),
            ),
            changeStatus: Schema.optionalKey(
              Schema.Literals(['new', 'same', 'changed', 'removed']).annotate({
                description:
                  "The result of the comparison between the two page versions. 'new' means this page did not exist before, 'same' means content has not changed, 'changed' means content has changed, 'removed' means the page was removed.",
              }),
            ),
            visibility: Schema.optionalKey(
              Schema.Literals(['visible', 'hidden']).annotate({
                description:
                  "The visibility of the current page/URL. 'visible' means the URL was discovered through an organic route (links or sitemap), 'hidden' means the URL was discovered through memory from previous crawls.",
              }),
            ),
            diff: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  "Git-style diff of changes when using 'git-diff' mode. Only present when the mode is set to 'git-diff'.",
              }),
            ),
            json: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({
                description:
                  "JSON comparison results when using 'json' mode. Only present when the mode is set to 'json'. This will emit a list of all the keys and their values from the `previous` and `current` scrapes based on the type defined in the `schema`. Example [here](/features/change-tracking)",
              }),
            ),
          }),
        ).annotate({
          description:
            'Change tracking information if `changeTracking` is in `formats`. Only present when the `changeTracking` format is requested.',
        }),
      ),
      branding: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            colorScheme: Schema.optionalKey(
              Schema.Literals(['light', 'dark']).annotate({
                description: 'The detected color scheme of the page.',
              }),
            ),
            logo: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({ description: 'URL of the primary logo.' }),
            ),
            colors: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  primary: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Primary brand color (hex).' }),
                  ),
                  secondary: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Secondary brand color (hex).' }),
                  ),
                  accent: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Accent color (hex).' }),
                  ),
                  background: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Background color (hex).' }),
                  ),
                  textPrimary: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Primary text color (hex).' }),
                  ),
                  textSecondary: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Secondary text color (hex).' }),
                  ),
                  link: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Link color (hex).' }),
                  ),
                  success: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Success/positive color (hex).' }),
                  ),
                  warning: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Warning color (hex).' }),
                  ),
                  error: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Error/danger color (hex).' }),
                  ),
                }),
              ).annotate({ description: 'Brand colors extracted from the page.' }),
            ),
            fonts: Schema.optionalKey(
              Schema.NullOr(
                Schema.Array(
                  Schema.Struct({
                    family: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Font family name.' }),
                    ),
                  }),
                ),
              ).annotate({ description: 'Array of font families used on the page.' }),
            ),
            typography: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  fontFamilies: Schema.optionalKey(
                    Schema.Struct({
                      primary: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Primary font family.' }),
                      ),
                      heading: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Heading font family.' }),
                      ),
                      code: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Code/monospace font family.' }),
                      ),
                    }).annotate({ description: 'Font families by role.' }),
                  ),
                  fontSizes: Schema.optionalKey(
                    Schema.Struct({
                      h1: Schema.optionalKey(Schema.String),
                      h2: Schema.optionalKey(Schema.String),
                      h3: Schema.optionalKey(Schema.String),
                      body: Schema.optionalKey(Schema.String),
                    }).annotate({ description: 'Font sizes for different text levels.' }),
                  ),
                  fontWeights: Schema.optionalKey(
                    Schema.Struct({
                      light: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      regular: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      medium: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      bold: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    }).annotate({ description: 'Font weight definitions.' }),
                  ),
                  lineHeights: Schema.optionalKey(
                    Schema.Struct({
                      heading: Schema.optionalKey(Schema.String),
                      body: Schema.optionalKey(Schema.String),
                    }).annotate({ description: 'Line height values for different text types.' }),
                  ),
                }),
              ).annotate({ description: 'Detailed typography information.' }),
            ),
            spacing: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  baseUnit: Schema.optionalKey(
                    Schema.Number.check(Schema.isInt()).annotate({
                      description: 'Base spacing unit in pixels.',
                    }),
                  ),
                  borderRadius: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Default border radius.' }),
                  ),
                  padding: Schema.optionalKey(
                    Schema.Struct({}).annotate({ description: 'Padding values.' }),
                  ),
                  margins: Schema.optionalKey(
                    Schema.Struct({}).annotate({ description: 'Margin values.' }),
                  ),
                }),
              ).annotate({ description: 'Spacing and layout information.' }),
            ),
            components: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  buttonPrimary: Schema.optionalKey(
                    Schema.Struct({
                      background: Schema.optionalKey(Schema.String),
                      textColor: Schema.optionalKey(Schema.String),
                      borderRadius: Schema.optionalKey(Schema.String),
                    }).annotate({ description: 'Primary button styles.' }),
                  ),
                  buttonSecondary: Schema.optionalKey(
                    Schema.Struct({
                      background: Schema.optionalKey(Schema.String),
                      textColor: Schema.optionalKey(Schema.String),
                      borderColor: Schema.optionalKey(Schema.String),
                      borderRadius: Schema.optionalKey(Schema.String),
                    }).annotate({ description: 'Secondary button styles.' }),
                  ),
                  input: Schema.optionalKey(
                    Schema.Struct({}).annotate({ description: 'Input field styles.' }),
                  ),
                }),
              ).annotate({ description: 'UI component styles.' }),
            ),
            icons: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({ description: 'Icon style information.' }),
            ),
            images: Schema.optionalKey(
              Schema.NullOr(
                Schema.Struct({
                  logo: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Logo image URL.' }),
                  ),
                  favicon: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Favicon URL.' }),
                  ),
                  ogImage: Schema.optionalKey(
                    Schema.String.annotate({ description: 'Open Graph image URL.' }),
                  ),
                }),
              ).annotate({ description: 'Brand images.' }),
            ),
            animations: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({
                description: 'Animation and transition settings.',
              }),
            ),
            layout: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({
                description: 'Layout configuration (grid, header/footer heights).',
              }),
            ),
            personality: Schema.optionalKey(
              Schema.NullOr(Schema.Struct({})).annotate({
                description: 'Brand personality traits (tone, energy, target audience).',
              }),
            ),
          }),
        ).annotate({
          description:
            'Branding information extracted from the page if `branding` is in `formats`. Includes colors, fonts, typography, spacing, components, and more.',
        }),
      ),
      product: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            title: Schema.String.annotate({ description: 'The product title.' }),
            brand: Schema.optionalKey(
              Schema.String.annotate({ description: 'The product brand or manufacturer.' }),
            ),
            category: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The product category, optionally as a breadcrumb path (e.g. 'Electronics > Audio > Headphones').",
              }),
            ),
            url: Schema.String.annotate({ description: 'The canonical URL of the product page.' }),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'The product description.' }),
            ),
            variants: Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The variant identifier.' }),
                ),
                sku: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The variant SKU.' }),
                ),
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The variant title.' }),
                ),
                values: Schema.optionalKey(
                  Schema.Record(Schema.String, Schema.String).annotate({
                    description: 'The variant option values (e.g. { "color": "Black" }).',
                  }),
                ),
                price: Schema.optionalKey(
                  Schema.Struct({
                    amount: Schema.Number.annotate({ description: 'The numeric price amount.' }),
                    currency: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The ISO 4217 currency code (e.g. 'USD').",
                      }),
                    ),
                    formatted: Schema.optionalKey(
                      Schema.String.annotate({
                        description: "The price formatted for display (e.g. '$199.99').",
                      }),
                    ),
                  }).annotate({ description: 'The current price of the variant.' }),
                ),
                sale: Schema.optionalKey(
                  Schema.Struct({
                    originalPrice: Schema.Struct({
                      amount: Schema.Number.annotate({ description: 'The numeric price amount.' }),
                      currency: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "The ISO 4217 currency code (e.g. 'USD').",
                        }),
                      ),
                      formatted: Schema.optionalKey(
                        Schema.String.annotate({
                          description: "The price formatted for display (e.g. '$249.99').",
                        }),
                      ),
                    }).annotate({
                      description: 'The original (pre-discount) price of the variant.',
                    }),
                  }).annotate({
                    description:
                      'Sale/discount information for the variant, present when the variant is discounted.',
                  }),
                ),
                availability: Schema.Struct({
                  inStock: Schema.NullOr(Schema.Boolean).annotate({
                    description:
                      'true when the page says the variant is in stock, false when it says it is out of stock, and null when the page does not state stock.',
                  }),
                  text: Schema.optionalKey(
                    Schema.String.annotate({
                      description: "Human-readable availability text (e.g. 'In Stock').",
                    }),
                  ),
                }).annotate({
                  description: 'The availability of the variant. Always present on a variant.',
                }),
                images: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      url: Schema.String.annotate({ description: 'Image URL.' }),
                      alt: Schema.optionalKey(
                        Schema.String.annotate({ description: 'Alternative text for the image.' }),
                      ),
                    }),
                  ).annotate({ description: 'Variant images.' }),
                ),
              }),
            ).annotate({ description: 'Product variants (e.g. different colors or sizes).' }),
          }),
        ).annotate({
          description:
            'Product information extracted from the page if `product` is in `formats`. Includes title, brand, category, description, and variants. Pricing, availability, and images live on each variant.',
        }),
      ),
      menu: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            isMenu: Schema.Boolean.annotate({
              description: 'Whether the page was identified as a menu.',
            }),
            confidence: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'A confidence score between 0 and 1 for the menu extraction.',
              }),
            ),
            merchant: Schema.optionalKey(
              Schema.Struct({
                name: Schema.String.annotate({ description: 'The merchant name.' }),
                type: Schema.optionalKey(
                  Schema.String.annotate({ description: "The merchant type (e.g. 'restaurant')." }),
                ),
              }).annotate({ description: 'The merchant the menu belongs to.' }),
            ),
            currency: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  "The ISO 4217 currency code for the menu (e.g. 'USD'), reported only when the page sources it.",
              }),
            ),
            sections: Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ description: 'The section identifier.' }),
                ),
                name: Schema.String.annotate({ description: 'The section name.' }),
                description: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'The section description.',
                  }),
                ),
                items: Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(
                      Schema.String.annotate({ description: 'The item identifier.' }),
                    ),
                    name: Schema.String.annotate({ description: 'The item name.' }),
                    description: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The item description.',
                      }),
                    ),
                    images: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          url: Schema.String.annotate({ description: 'Image URL.' }),
                          alt: Schema.optionalKey(
                            Schema.NullOr(Schema.String).annotate({
                              description: 'Alternative text for the image.',
                            }),
                          ),
                        }),
                      ).annotate({ description: 'Item images.' }),
                    ),
                    price: Schema.optionalKey(
                      Schema.Struct({
                        amount: Schema.Number.annotate({
                          description: 'The numeric price amount.',
                        }),
                        currency: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The ISO 4217 currency code (e.g. 'USD').",
                          }),
                        ),
                        formatted: Schema.optionalKey(
                          Schema.String.annotate({
                            description: "The price formatted for display (e.g. '$7.99').",
                          }),
                        ),
                      }).annotate({ description: 'The price of the item.' }),
                    ),
                    availability: Schema.optionalKey(
                      Schema.Struct({
                        inStock: Schema.Boolean.annotate({
                          description: 'Whether the item is available.',
                        }),
                        text: Schema.optionalKey(
                          Schema.NullOr(Schema.String).annotate({
                            description: 'Human-readable availability text.',
                          }),
                        ),
                      }).annotate({ description: 'The availability of the item.' }),
                    ),
                    dietary: Schema.optionalKey(
                      Schema.Array(Schema.String).annotate({
                        description: "Dietary tags for the item (e.g. ['vegetarian']).",
                      }),
                    ),
                    calories: Schema.optionalKey(
                      Schema.NullOr(Schema.Number).annotate({
                        description: "The item's calorie count.",
                      }),
                    ),
                    optionGroups: Schema.optionalKey(
                      Schema.Array(Schema.Struct({})).annotate({
                        description: 'Option/modifier groups for the item.',
                      }),
                    ),
                    identifiers: Schema.optionalKey(
                      Schema.Struct({
                        merchantItemId: Schema.optionalKey(
                          Schema.String.annotate({ description: "The merchant's own item ID." }),
                        ),
                      }).annotate({ description: 'Merchant-specific identifiers for the item.' }),
                    ),
                    url: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The canonical URL of the item.',
                      }),
                    ),
                    sourceUrl: Schema.optionalKey(
                      Schema.NullOr(Schema.String).annotate({
                        description: 'The URL the item was extracted from.',
                      }),
                    ),
                  }),
                ).annotate({ description: 'The items in the section.' }),
              }),
            ).annotate({ description: "Menu sections (e.g. 'Appetizers', 'Entrees')." }),
            sourceUrl: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The URL the menu was extracted from.',
              }),
            ),
          }),
        ).annotate({
          description:
            'Menu information extracted from the page if `menu` is in `formats`. Includes the merchant, currency, and a list of sections, where each section carries items with description, images, price, availability, dietary tags, calories, and option groups.',
        }),
      ),
      tools: Schema.optionalKey(
        Schema.NullOr(Schema.Array(DiscoveredToolSchema)).annotate({
          description:
            "Tool contracts matched to the scraped page's domain. Present only when `domainTools` is `true` on the request. Requires Alexandria access and no zero data retention (403 otherwise); free.",
        }),
      ),
    }),
  ),
})

export type ScrapeResponse = Schema.Schema.Type<typeof ScrapeResponseSchema>

export const FindToolsOptionsSchema = Schema.Struct({
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Natural-language description of the data you need. Returns tools that match by meaning.',
    }),
  ),
  urls: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))).annotate({
      description: 'Website URLs. Returns tools whose provider matches the domain of a URL.',
    }),
  ),
  providers: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Provider IDs to browse, e.g. `particle`.',
    }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Category IDs to browse.' }),
  ),
  groups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Group IDs to browse.' }),
  ),
  capabilities: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Exact capability IDs to return.' }),
  ),
  level: Schema.optionalKey(
    Schema.Literals(['providers', 'groups', 'tools']).annotate({
      description: 'The catalogue level to list in `items`.',
    }),
  ),
  expand: Schema.optionalKey(
    Schema.Array(Schema.Literals(['options', 'response', 'examples'])).annotate({
      description:
        'Contract parts to include on each tool. Use `["options", "response"]` for inputs and output shape, add `examples` for example payloads, or use `[]` for compact results.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Maximum number of items on the page.',
    }),
  ),
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Number of items to skip, for pagination.',
    }),
  ),
}).annotate({
  description:
    'Options for the Find Tools capability (`provider: firecrawl`, `capability: find-tools`) in an `alexandria` call. Find Tools is free and does not execute the tools it returns. All fields are optional. Selectors narrow the results.',
})

export type FindToolsOptions = Schema.Schema.Type<typeof FindToolsOptionsSchema>

export const AlexandriaCallSchema = Schema.Struct({
  provider: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({ description: 'The catalogued provider to call, e.g. `fred`.' }),
  capability: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
    Schema.makeFilter((input) => [...input].length <= 200, {
      expected: 'a string of at most 200 characters',
    }),
  ).annotate({
    description: 'The provider-relative capability to invoke, e.g. `series/observations`.',
  }),
  options: Schema.Union([
    FindToolsOptionsSchema,
    Schema.Unknown.annotate({
      description: 'Options for any other capability, as its contract defines them.',
    }),
  ])
    .pipe(Schema.withDecodingDefault(Effect.succeed({})))
    .annotate({
      description:
        'Capability-specific options passed through to the provider tool. For Find Tools (`provider: firecrawl`, `capability: find-tools`), use `FindToolsOptions`.',
    }),
}).annotate({ description: 'A single provider tool to execute from the Alexandria catalogue.' })

export type AlexandriaCall = Schema.Schema.Type<typeof AlexandriaCallSchema>

export const FindToolsDataSchema = Schema.Struct({
  level: Schema.Literals(['providers', 'groups', 'tools']).annotate({
    description: 'The catalogue level of the items on this page.',
  }),
  items: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: "The entry's identifier." }),
      name: Schema.String.annotate({ description: 'Human-readable name of the entry.' }),
      next: Schema.optionalKey(
        AlexandriaCallSchema.annotate({
          description: 'An `alexandria` call that returns more detail for this entry.',
        }),
      ),
      execute: Schema.optionalKey(
        Schema.Struct({ provider: Schema.String, capability: Schema.String }).annotate({
          description:
            'The `provider` and `capability` to put in an `alexandria` call to execute this tool.',
        }),
      ),
    }),
  ).annotate({
    description:
      'Catalogue entries at `level`. At the `tools` level, each item also has the tool fields of `DiscoveredTool` (`provider`, `capability`, `description`, `creditsCost`, `perRecord`), plus `options` and `response` when `expand` asks for them.',
  }),
  total: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Total number of entries that match the selectors.',
  }),
  next: Schema.optionalKey(
    Schema.NullOr(AlexandriaCallSchema).annotate({
      description:
        'An `alexandria` call for the next page of this listing, or `null` on the last page.',
    }),
  ),
}).annotate({
  description:
    'One page of the Alexandria catalogue, returned in `data.alexandria[].data` for a Find Tools call. The call costs 0 credits.',
})

export type FindToolsData = Schema.Schema.Type<typeof FindToolsDataSchema>

export const AlexandriaResultSchema = Schema.Union([
  Schema.Struct({
    provider: Schema.String.annotate({ description: 'The provider that was called.' }),
    capability: Schema.String.annotate({ description: 'The capability that was invoked.' }),
    creditsCost: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
      description: 'Credits charged for this call.',
    }),
    data: Schema.Union([
      FindToolsDataSchema,
      Schema.Unknown.annotate({
        description: 'The response of any other capability, as its contract defines it.',
      }),
    ]).annotate({
      description:
        "The provider's response payload. For Find Tools (`provider: firecrawl`, `capability: find-tools`), this is a `FindToolsData` page.",
    }),
    records: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'Number of records returned, when applicable.',
      }),
    ),
    upstreamStatus: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description: 'HTTP status code returned by the upstream provider, when applicable.',
      }),
    ),
  }),
  Schema.Struct({
    provider: Schema.optionalKey(
      Schema.String.annotate({ description: 'The provider that was called.' }),
    ),
    capability: Schema.optionalKey(
      Schema.String.annotate({ description: 'The capability that was invoked.' }),
    ),
    creditsCost: Schema.Number.check(Schema.isInt())
      .pipe(Schema.withDecodingDefault(Effect.succeed(0)))
      .annotate({ description: 'Always 0 for a failed call.' }),
    error: Schema.Struct({
      code: Schema.String.annotate({ description: 'Machine-readable error code for this call.' }),
      message: Schema.String.annotate({
        description: 'Human-readable error message for this call.',
      }),
      status: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'HTTP status code returned by the upstream provider, when applicable.',
        }),
      ),
    }),
  }),
]).annotate({
  description:
    'The outcome of one executed Alexandria call, returned in the same order as the request.',
})

export type AlexandriaResult = Schema.Schema.Type<typeof AlexandriaResultSchema>

export const AlexandriaScrapeResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  scrape_id: Schema.String.annotate({
    description:
      'Identifier for this request. A completed request replays the same response and `scrape_id` when retried with the same `x-request-id`.',
  }),
  data: Schema.Struct({
    alexandria: Schema.Array(AlexandriaResultSchema).annotate({
      description: 'Results for each requested Alexandria call, in the same order as the request.',
    }),
    creditsCost: Schema.Number.check(Schema.isInt()).annotate({
      description: 'Sum of `creditsCost` across successful items.',
    }),
  }),
}).annotate({
  description:
    'Response returned when the request executed Alexandria provider tools instead of scraping a URL.',
})

export type AlexandriaScrapeResponse = Schema.Schema.Type<typeof AlexandriaScrapeResponseSchema>

export const CrawlStatusResponseObjSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The current status of the crawl. Can be `scraping`, `completed`, or `failed`.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages that were attempted to be crawled.',
    }),
  ),
  completed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of pages that have been successfully crawled.',
    }),
  ),
  creditsUsed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of credits used for the crawl.',
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the crawl will expire.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the crawl was started.' }),
  ),
  completedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the crawl finished. Present only when the crawl is in a terminal state (`completed`, `failed`, or `cancelled`).',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Crawl duration in seconds. For terminal crawls, this is the elapsed time from `createdAt` to `completedAt`. For in-progress crawls, it is the elapsed time from `createdAt` to now.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL to retrieve the next 10MB of data. Returned if the crawl is not completed or if the response is larger than 10MB.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        markdown: Schema.optionalKey(Schema.String),
        pages: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                pageNumber: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '1-based physical PDF page number.',
                  }),
                ),
                markdown: Schema.optionalKey(Schema.String),
              }),
            ),
          ).annotate({
            description:
              'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
          }),
        ),
        blocks: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                pageNumber: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '1-based physical PDF page number.',
                  }),
                ),
                width: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                  }),
                ),
                height: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Page render height in px. Null for pages that never rendered.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Page-level rollup: ok | partial | failed.',
                  }),
                ),
                items: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Stable within a response: p<page>.b<index in reading order>.',
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                        }),
                      ),
                      label: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'Raw layout-model label, passthrough for forward compatibility.',
                        }),
                      ),
                      bbox: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(Schema.Number).check(Schema.isBetweenLength(4, 4)),
                        ).annotate({
                          description:
                            '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                        }),
                      ),
                      content: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Markdown fragment this block contributed to the document markdown.',
                        }),
                      ),
                      markdownSpan: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(Schema.Number.check(Schema.isInt())).check(
                            Schema.isBetweenLength(2, 2),
                          ),
                        ).annotate({
                          description:
                            "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                        }),
                      ),
                      readingOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      source: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                        }),
                      ),
                      confidence: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(
                            Schema.NullOr(Schema.Number).annotate({
                              description:
                                'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                            }),
                          ),
                          ocr: Schema.optionalKey(
                            Schema.NullOr(Schema.Number).annotate({
                              description:
                                'Text confidence when the source path provides one; null otherwise.',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ).annotate({
            description:
              'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
          }),
        ),
        html: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'HTML version of the content on page if `includeHtml`  is true',
          }),
        ),
        rawHtml: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Raw HTML content of the page if `includeRawHtml`  is true',
          }),
        ),
        rawBase64: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
          }),
        ),
        links: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'List of links on the page if `includeLinks` is true',
          }),
        ),
        screenshot: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Screenshot of the page if `includeScreenshot` is true',
          }),
        ),
        metadata: Schema.optionalKey(
          Schema.Struct({
            title: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
                description: 'Title extracted from the page, can be a string or array of strings',
              }),
            ),
            description: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
                description:
                  'Description extracted from the page, can be a string or array of strings',
              }),
            ),
            language: Schema.optionalKey(
              Schema.NullOr(Schema.Union([Schema.String, Schema.Array(Schema.String)])).annotate({
                description:
                  'Language extracted from the page, can be a string or array of strings',
              }),
            ),
            sourceURL: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description:
                  "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'The final URL of the page after all redirects have been followed.',
              }),
            ),
            keywords: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
                description:
                  'Keywords extracted from the page, can be a string or array of strings',
              }),
            ),
            ogLocaleAlternate: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Alternative locales for the page',
              }),
            ),
            '<any other metadata> ': Schema.optionalKey(Schema.String),
            statusCode: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The status code of the page',
              }),
            ),
            numPages: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
              }),
            ),
            totalPages: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
              }),
            ),
            error: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The error message of the page',
              }),
            ),
            concurrencyLimited: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether this scrape was throttled due to team concurrency limits',
              }),
            ),
            concurrencyQueueDurationMs: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
              }),
            ),
          }),
        ),
      }),
    ).annotate({ description: 'The data of the crawl.' }),
  ),
})

export type CrawlStatusResponseObj = Schema.Schema.Type<typeof CrawlStatusResponseObjSchema>

export const CrawlErrorsResponseObjSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(Schema.String),
        timestamp: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ description: 'ISO timestamp of failure' }),
        ),
        url: Schema.optionalKey(Schema.String.annotate({ description: 'Scraped URL' })),
        error: Schema.optionalKey(Schema.String.annotate({ description: 'Error message' })),
      }),
    ).annotate({ description: 'Errored scrape jobs and error details' }),
  ),
  robotsBlocked: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of URLs that were attempted in scraping but were blocked by robots.txt',
    }),
  ),
})

export type CrawlErrorsResponseObj = Schema.Schema.Type<typeof CrawlErrorsResponseObjSchema>

export const BatchScrapeStatusResponseObjSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The current status of the batch scrape. Can be `scraping`, `completed`, or `failed`.',
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The total number of pages that were attempted to be scraped.',
    }),
  ),
  completed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of pages that have been successfully scraped.',
    }),
  ),
  creditsUsed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The number of credits used for the batch scrape.',
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the batch scrape will expire.' }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time when the batch scrape was started.' }),
  ),
  completedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The date and time when the batch scrape finished. Present only when the batch scrape is in a terminal state (`completed`, `failed`, or `cancelled`).',
    }),
  ),
  duration: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Batch scrape duration in seconds. For terminal batch scrapes, this is the elapsed time from `createdAt` to `completedAt`. For in-progress batch scrapes, it is the elapsed time from `createdAt` to now.',
    }),
  ),
  next: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({
      description:
        'The URL to retrieve the next 10MB of data. Returned if the batch scrape is not completed or if the response is larger than 10MB.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        markdown: Schema.optionalKey(Schema.String),
        pages: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                pageNumber: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '1-based physical PDF page number.',
                  }),
                ),
                markdown: Schema.optionalKey(Schema.String),
              }),
            ),
          ).annotate({
            description:
              'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
          }),
        ),
        blocks: Schema.optionalKey(
          Schema.NullOr(
            Schema.Array(
              Schema.Struct({
                pageNumber: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: '1-based physical PDF page number.',
                  }),
                ),
                width: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description:
                      'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                  }),
                ),
                height: Schema.optionalKey(
                  Schema.NullOr(Schema.Number).annotate({
                    description: 'Page render height in px. Null for pages that never rendered.',
                  }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Page-level rollup: ok | partial | failed.',
                  }),
                ),
                items: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Stable within a response: p<page>.b<index in reading order>.',
                        }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                        }),
                      ),
                      label: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'Raw layout-model label, passthrough for forward compatibility.',
                        }),
                      ),
                      bbox: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(Schema.Number).check(Schema.isBetweenLength(4, 4)),
                        ).annotate({
                          description:
                            '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                        }),
                      ),
                      content: Schema.optionalKey(
                        Schema.String.annotate({
                          description:
                            'Markdown fragment this block contributed to the document markdown.',
                        }),
                      ),
                      markdownSpan: Schema.optionalKey(
                        Schema.NullOr(
                          Schema.Array(Schema.Number.check(Schema.isInt())).check(
                            Schema.isBetweenLength(2, 2),
                          ),
                        ).annotate({
                          description:
                            "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                        }),
                      ),
                      readingOrder: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                      source: Schema.optionalKey(
                        Schema.NullOr(Schema.String).annotate({
                          description:
                            'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                        }),
                      ),
                      confidence: Schema.optionalKey(
                        Schema.Struct({
                          layout: Schema.optionalKey(
                            Schema.NullOr(Schema.Number).annotate({
                              description:
                                'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                            }),
                          ),
                          ocr: Schema.optionalKey(
                            Schema.NullOr(Schema.Number).annotate({
                              description:
                                'Text confidence when the source path provides one; null otherwise.',
                            }),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
              }),
            ),
          ).annotate({
            description:
              'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
          }),
        ),
        html: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'HTML version of the content on page if `includeHtml`  is true',
          }),
        ),
        rawHtml: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Raw HTML content of the page if `includeRawHtml`  is true',
          }),
        ),
        rawBase64: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description:
              'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
          }),
        ),
        links: Schema.optionalKey(
          Schema.Array(Schema.String).annotate({
            description: 'List of links on the page if `includeLinks` is true',
          }),
        ),
        screenshot: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Screenshot of the page if `includeScreenshot` is true',
          }),
        ),
        metadata: Schema.optionalKey(
          Schema.Struct({
            title: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
                description: 'Title extracted from the page, can be a string or array of strings',
              }),
            ),
            description: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
                description:
                  'Description extracted from the page, can be a string or array of strings',
              }),
            ),
            language: Schema.optionalKey(
              Schema.NullOr(Schema.Union([Schema.String, Schema.Array(Schema.String)])).annotate({
                description:
                  'Language extracted from the page, can be a string or array of strings',
              }),
            ),
            sourceURL: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description:
                  "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
              }),
            ),
            url: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                description: 'The final URL of the page after all redirects have been followed.',
              }),
            ),
            keywords: Schema.optionalKey(
              Schema.Union([Schema.String, Schema.Array(Schema.String)]).annotate({
                description:
                  'Keywords extracted from the page, can be a string or array of strings',
              }),
            ),
            ogLocaleAlternate: Schema.optionalKey(
              Schema.Array(Schema.String).annotate({
                description: 'Alternative locales for the page',
              }),
            ),
            '<any other metadata> ': Schema.optionalKey(Schema.String),
            statusCode: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'The status code of the page',
              }),
            ),
            numPages: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
              }),
            ),
            totalPages: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description:
                  "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
              }),
            ),
            error: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The error message of the page',
              }),
            ),
            concurrencyLimited: Schema.optionalKey(
              Schema.Boolean.annotate({
                description: 'Whether this scrape was throttled due to team concurrency limits',
              }),
            ),
            concurrencyQueueDurationMs: Schema.optionalKey(
              Schema.Number.annotate({
                description:
                  'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
              }),
            ),
          }),
        ),
      }),
    ).annotate({ description: 'The data of the batch scrape.' }),
  ),
})

export type BatchScrapeStatusResponseObj = Schema.Schema.Type<
  typeof BatchScrapeStatusResponseObjSchema
>

export const CrawlResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
})

export type CrawlResponse = Schema.Schema.Type<typeof CrawlResponseSchema>

export const BatchScrapeResponseObjSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  invalidURLs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
    }),
  ),
})

export type BatchScrapeResponseObj = Schema.Schema.Type<typeof BatchScrapeResponseObjSchema>

export const MapResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  links: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        title: Schema.optionalKey(
          Schema.String.annotate({ description: 'The title of the page, if available.' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'A description of the page, if available.' }),
        ),
      }),
    ),
  ),
})

export type MapResponse = Schema.Schema.Type<typeof MapResponseSchema>

export const ExtractResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  id: Schema.optionalKey(Schema.String),
  invalidURLs: Schema.optionalKey(
    Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description:
        'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
    }),
  ),
})

export type ExtractResponse = Schema.Schema.Type<typeof ExtractResponseSchema>

export const ExtractStatusResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(Schema.Struct({})),
  status: Schema.optionalKey(
    Schema.Literals(['completed', 'processing', 'failed', 'cancelled']).annotate({
      description: 'The current status of the extract job',
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  tokensUsed: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'The number of tokens used by the extract job. Only available if the job is completed.',
    }),
  ),
})

export type ExtractStatusResponse = Schema.Schema.Type<typeof ExtractStatusResponseSchema>

export const SearchFeedbackRequestSchema = Schema.Struct({
  rating: Schema.Literals(['good', 'partial', 'bad']),
  valuableSources: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        reason: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 1000, {
              expected: 'a string of at most 1000 characters',
            }),
          ),
        ),
      }),
    ).check(Schema.isMaxLength(50)),
  ),
  missingContent: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        topic: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 200, {
            expected: 'a string of at most 200 characters',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
        ),
      }),
    ).check(Schema.isMaxLength(20)),
  ),
  querySuggestions: Schema.optionalKey(
    Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 2000, {
        expected: 'a string of at most 2000 characters',
      }),
    ),
  ),
  origin: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('api'))),
  integration: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({
  description:
    "For 'good', include valuableSources. For 'partial', include valuableSources or missingContent. For 'bad', include missingContent or querySuggestions.",
})

export type SearchFeedbackRequest = Schema.Schema.Type<typeof SearchFeedbackRequestSchema>

export const SupportAskRequestSchema = Schema.Struct({
  question: Schema.String.annotate({
    description: 'Question or issue for the support agent to diagnose.',
  }),
  rationale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional context about what the end user is trying to accomplish.',
    }),
  ),
})

export type SupportAskRequest = Schema.Schema.Type<typeof SupportAskRequestSchema>

export const SupportAskResponseSchema = Schema.Struct({
  answer: Schema.optionalKey(
    Schema.String.annotate({ description: 'Diagnosis and recommended fix.' }),
  ),
  confidence: Schema.optionalKey(Schema.Literals(['high', 'medium', 'low'])),
  fixParameters: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Machine-readable API parameters that may fix the issue.',
    }),
  ),
  validation: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Validation result when the support agent tested or attempted a fix.',
    }),
  ),
  feedback: Schema.optionalKey(
    Schema.NullOr(Schema.Unknown).annotate({
      description: 'Present when the support agent is blocked or needs more information.',
    }),
  ),
  durationMs: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Total support-agent execution time in milliseconds.',
    }),
  ),
})

export type SupportAskResponse = Schema.Schema.Type<typeof SupportAskResponseSchema>

export const SupportProxyErrorResponseSchema = Schema.Struct({
  error: Schema.optionalKey(
    Schema.String.annotate({ description: 'Support proxy or upstream error code.' }),
  ),
})

export type SupportProxyErrorResponse = Schema.Schema.Type<typeof SupportProxyErrorResponseSchema>

export const ResearchIdMapSchema = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String),
).annotate({
  description: 'Source identifiers grouped by namespace.',
  jsonSchemaExamples: [{ arxiv: ['2105.05233'] }],
})

export type ResearchIdMap = Schema.Schema.Type<typeof ResearchIdMapSchema>

export const ResearchPaperSignalsSchema = Schema.Struct({
  structural: Schema.Number.annotate({ description: 'Raw structural graph signal.' }),
  semantic: Schema.Number.annotate({ description: 'Semantic score from the intent search.' }),
  articleRank: Schema.Number.annotate({ description: 'Structural expansion article-rank score.' }),
  seedOverlap: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
    description: 'Number of distinct seeds connected to this candidate.',
  }),
})

export type ResearchPaperSignals = Schema.Schema.Type<typeof ResearchPaperSignalsSchema>

export const ResearchPaperResultSchema = Schema.Struct({
  paperId: Schema.String.annotate({
    description: 'Canonical paper id, or web:<url> for SERP-discovered display results.',
  }),
  primaryId: Schema.String.annotate({
    description: 'Preferred cite/fetch id such as arxiv:<id>, pmid:<id>, pmcid:<id>, or doi:<id>.',
  }),
  ids: Schema.optionalKey(ResearchIdMapSchema),
  title: Schema.String,
  abstract: Schema.String,
  score: Schema.Number,
  signals: Schema.optionalKey(ResearchPaperSignalsSchema),
})

export type ResearchPaperResult = Schema.Schema.Type<typeof ResearchPaperResultSchema>

export const ResearchPaperMetadataSchema = Schema.Struct({
  paperId: Schema.String.annotate({ description: 'Canonical paper id.' }),
  ids: Schema.optionalKey(ResearchIdMapSchema),
  title: Schema.String,
  abstract: Schema.String,
  authors: Schema.optionalKey(
    Schema.String.annotate({ description: 'Comma-joined author names.' }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Paper categories.' }),
  ),
  createdDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Original creation date string.' }),
  ),
  updateDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last-updated date string.' }),
  ),
})

export type ResearchPaperMetadata = Schema.Schema.Type<typeof ResearchPaperMetadataSchema>

export const ResearchPassageSchema = Schema.Struct({
  text: Schema.String.annotate({
    description: 'In-body passage text. May include markdown tables.',
  }),
  score: Schema.Number.annotate({ description: 'Dense similarity score for the passage.' }),
})

export type ResearchPassage = Schema.Schema.Type<typeof ResearchPassageSchema>

export const ResearchSearchPapersResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  results: Schema.Array(ResearchPaperResultSchema),
})

export type ResearchSearchPapersResponse = Schema.Schema.Type<
  typeof ResearchSearchPapersResponseSchema
>

export const ResearchPaperMetadataResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  paper: ResearchPaperMetadataSchema,
})

export type ResearchPaperMetadataResponse = Schema.Schema.Type<
  typeof ResearchPaperMetadataResponseSchema
>

export const ResearchReadPaperResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  paper: ResearchPaperMetadataSchema,
  paperId: Schema.String,
  query: Schema.String,
  passages: Schema.Array(ResearchPassageSchema),
})

export type ResearchReadPaperResponse = Schema.Schema.Type<typeof ResearchReadPaperResponseSchema>

export const ResearchSimilarPapersResponseSchema = Schema.Struct({
  success: Schema.Boolean,
  results: Schema.Array(ResearchPaperResultSchema),
  poolSize: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  truncated: Schema.Boolean,
  note: Schema.optionalKey(Schema.NullOr(Schema.String)),
})

export type ResearchSimilarPapersResponse = Schema.Schema.Type<
  typeof ResearchSimilarPapersResponseSchema
>

export const DeveloperSearchResultSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Stable result id, such as `issue:owner/repo#123`. The prefix is the result kind.',
      jsonSchemaExamples: ['issue:firecrawl/firecrawl#1234'],
    }),
  ),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Frequently absent on `doc` results, where the source page carries no usable title. Fall back to `url`.',
    }),
  ),
  passages: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        text: Schema.optionalKey(Schema.String),
        citation_url: Schema.optionalKey(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'URL to cite for this passage.',
          }),
        ),
        truncated: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Present and true when `text` omits bytes from the full passage.',
          }),
        ),
        served_span: Schema.optionalKey(
          Schema.Struct({
            start: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
            end: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
          }).annotate({
            description:
              'Byte offsets of `text` within the full passage when it is one contiguous span. Absent for table context assembled from separate rows.',
          }),
        ),
        full_tokens_est: Schema.optionalKey(
          Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
            description: 'Approximate token count of the full passage.',
          }),
        ),
      }),
    ).annotate({ description: 'Matched passages in markdown, so tables and code blocks survive.' }),
  ),
  license: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'SPDX license id, verbatim, including `NOASSERTION`. Absent when the license is not known.',
      jsonSchemaExamples: ['MIT'],
    }),
  ),
})

export type DeveloperSearchResult = Schema.Schema.Type<typeof DeveloperSearchResultSchema>

export const DeveloperSearchResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  results: Schema.optionalKey(Schema.Array(DeveloperSearchResultSchema)),
  coverage: Schema.optionalKey(
    Schema.Struct({
      doc: Schema.optionalKey(Schema.Literals(['ok', 'degraded', 'unavailable', 'skipped'])),
      issue: Schema.optionalKey(Schema.Literals(['ok', 'degraded', 'unavailable', 'skipped'])),
      pull_request: Schema.optionalKey(
        Schema.Literals(['ok', 'degraded', 'unavailable', 'skipped']),
      ),
      readme: Schema.optionalKey(Schema.Literals(['ok', 'degraded', 'unavailable', 'skipped'])),
    }).annotate({
      description:
        'Outcome for each result type. Check this when an expected result type is missing: `skipped` means your `types` value did not ask for that type, while `degraded` or `unavailable` means the gap came from the index or from a filter, not from the query. A repository filter is one such cause — see [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
    }),
  ),
  reranked: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the ranked list went through the reranking stage.',
    }),
  ),
  repos: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        repo: Schema.optionalKey(Schema.String),
        indexed: Schema.optionalKey(Schema.Boolean),
        types: Schema.optionalKey(
          Schema.Struct({
            issue: Schema.optionalKey(Schema.Boolean),
            pullRequest: Schema.optionalKey(Schema.Boolean),
            readme: Schema.optionalKey(Schema.Boolean),
          }).annotate({
            description:
              'Which result types are indexed for this repository: `issue`, `pullRequest`, and `readme`.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Present only when `repos` was sent. Echoes each slug with whether it is indexed, plus a per-type breakdown under `types`.',
      jsonSchemaExamples: [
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
  sources: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        source: Schema.optionalKey(Schema.String),
        indexed: Schema.optionalKey(Schema.Boolean),
      }),
    ).annotate({
      description:
        'Present only when `sources` was sent. Reports each id exactly as requested along with whether it is indexed. `indexed: true` means the source has a published generation, so documentation evidence from it may appear; `indexed: false` means nothing from that id can match, which distinguishes an id that is not in the index from a query that simply found nothing.',
      jsonSchemaExamples: [
        [
          { source: 'some-docs-site', indexed: true },
          { source: 'unknown-docs-site', indexed: false },
        ],
      ],
    }),
  ),
})

export type DeveloperSearchResponse = Schema.Schema.Type<typeof DeveloperSearchResponseSchema>

export const GovSearchResponseSchema = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean),
  data: Schema.optionalKey(
    Schema.Struct({
      web: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            url: Schema.optionalKey(
              Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
            ),
            title: Schema.optionalKey(Schema.String),
            description: Schema.optionalKey(
              Schema.String.annotate({ description: 'Matched snippet from the source document.' }),
            ),
            position: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: '1-based rank in the result list.',
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export type GovSearchResponse = Schema.Schema.Type<typeof GovSearchResponseSchema>

export const EndpointFeedbackRequestSchema = (() => {
  const M0 = SearchFeedbackRequestSchema
  const M1 = Schema.Struct({
    endpoint: Schema.Literals(['search', 'scrape', 'parse', 'map']),
    jobId: Schema.String.check(Schema.isUUID()),
    issues: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9][a-z0-9_-]*$/),
          Schema.makeFilter((input) => [...input].length <= 80, {
            expected: 'a string of at most 80 characters',
          }),
        ),
      ).check(Schema.isMaxLength(20)),
    ),
    tags: Schema.optionalKey(
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-z0-9][a-z0-9_-]*$/),
          Schema.makeFilter((input) => [...input].length <= 80, {
            expected: 'a string of at most 80 characters',
          }),
        ),
      ).check(Schema.isMaxLength(20)),
    ),
    note: Schema.optionalKey(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 4000, {
          expected: 'a string of at most 4000 characters',
        }),
      ),
    ),
    url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
    pageNumbers: Schema.optionalKey(
      Schema.Array(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).check(
        Schema.isMaxLength(100),
      ),
    ),
    metadata: Schema.optionalKey(
      Schema.Unknown.annotate({
        description:
          'Small endpoint-specific metadata object. Must be 8KB or smaller; do not include full endpoint results.',
      }),
    ),
    missingContent: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          topic: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 200, {
              expected: 'a string of at most 200 characters',
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2000, {
                expected: 'a string of at most 2000 characters',
              }),
            ),
          ),
        }),
      ).check(Schema.isMaxLength(50)),
    ),
  }).annotate({
    description:
      'Submit feedback for a v2 job. Include at least one substantive signal such as issues, note, valuableSources, missingContent, querySuggestions, url, or pageNumbers.',
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()

export type EndpointFeedbackRequest = Schema.Schema.Type<typeof EndpointFeedbackRequestSchema>

export const FeedbackResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
  feedbackId: Schema.String.check(Schema.isUUID()),
  creditsRefunded: Schema.Number,
  alreadySubmitted: Schema.optionalKey(Schema.Boolean),
  dailyCapReached: Schema.optionalKey(Schema.Boolean),
  creditsRefundedToday: Schema.optionalKey(Schema.Number),
  dailyRefundCap: Schema.optionalKey(Schema.Number),
  warning: Schema.optionalKey(Schema.String),
})

export type FeedbackResponse = Schema.Schema.Type<typeof FeedbackResponseSchema>

export const FeedbackErrorResponseSchema = Schema.Struct({
  success: Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  error: Schema.String,
  feedbackErrorCode: Schema.optionalKey(Schema.String),
  details: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
})

export type FeedbackErrorResponse = Schema.Schema.Type<typeof FeedbackErrorResponseSchema>

export const AgentPendingApprovalSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Send this as `approvalId`.' })),
  kind: Schema.optionalKey(
    Schema.Literals(['calls', 'terms']).annotate({
      description:
        '`calls`: paid provider calls held back by `requireApproval`. `terms`: providers whose data terms need accepting (`onTermsRequired: "ask"`). Absent on items written before terms offers existed, which are `calls`.',
    }),
  ),
  reason: Schema.optionalKey(
    Schema.String.annotate({ description: 'Why the agent wants to make these calls.' }),
  ),
  calls: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Pass in `exchange.approve.callIds` to approve only some calls.',
          }),
        ),
        provider: Schema.optionalKey(Schema.String),
        capability: Schema.optionalKey(Schema.String),
        input: Schema.optionalKey(
          Schema.Struct({}).annotate({ description: 'The options the call would run with.' }),
        ),
        more: Schema.optionalKey(
          Schema.Array(Schema.Struct({})).annotate({
            description: 'Further inputs the same call would run with.',
          }),
        ),
        creditsEstimate: Schema.optionalKey(
          Schema.NullOr(Schema.Number).annotate({
            description: 'Estimated credits, or null when unknown.',
          }),
        ),
      }),
    ).annotate({
      description: 'The paid calls waiting for approval. Empty on a `terms` approval.',
    }),
  ),
  terms: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        provider: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        capability: Schema.optionalKey(Schema.String),
        adds: Schema.optionalKey(
          Schema.String.annotate({ description: 'What the provider would add.' }),
        ),
        version: Schema.optionalKey(Schema.String.annotate({ description: 'The terms version.' })),
        digest: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Null when the catalog published no digest; `terms/show` returns it.',
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Where a person accepts the terms in the dashboard.',
          }),
        ),
      }),
    ).annotate({ description: 'On a `terms` approval, the providers whose terms need accepting.' }),
  ),
  resolution: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        approved: Schema.optionalKey(Schema.Boolean),
        callIds: Schema.optionalKey(Schema.Array(Schema.String)),
        always: Schema.optionalKey(Schema.Boolean),
        byRunId: Schema.optionalKey(Schema.String),
      }),
    ).annotate({ description: 'Null until a later turn answers the approval.' }),
  ),
}).annotate({
  description:
    'What the turn stopped to ask. Answer it on the next turn of the thread with `exchange.approve` or `exchange.decline`.',
})

export type AgentPendingApproval = Schema.Schema.Type<typeof AgentPendingApprovalSchema>

export const AgentExchangeSummarySchema = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean),
  toolkits: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Pinned providers. Empty or absent means every provider the team can use.',
    }),
  ),
  requireApproval: Schema.optionalKey(Schema.Boolean),
  onTermsRequired: Schema.optionalKey(Schema.Literals(['skip', 'ask'])),
  paidCalls: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Paid provider calls the run made.',
    }),
  ),
  creditsUsed: Schema.optionalKey(
    Schema.NullOr(Schema.Number).annotate({
      description: 'Credits the provider calls used, or null when unknown.',
    }),
  ),
  skippedProviders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        provider: Schema.optionalKey(Schema.String),
        name: Schema.optionalKey(Schema.String),
        capability: Schema.optionalKey(Schema.String),
        adds: Schema.optionalKey(
          Schema.String.annotate({ description: 'What the provider would have added.' }),
        ),
        reason: Schema.optionalKey(Schema.Literal('terms_required')),
        version: Schema.optionalKey(Schema.String.annotate({ description: 'The terms version.' })),
        termsUrl: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Where a person accepts the terms in the dashboard.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Providers that would have helped but need data terms your team has not accepted. Any `onTermsRequired` mode.',
    }),
  ),
  requiresAction: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.Literal('accept_terms')),
      approvalId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The `terms` `pendingApproval` to answer once the terms are accepted.',
        }),
      ),
      providers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            provider: Schema.optionalKey(Schema.String),
            name: Schema.optionalKey(Schema.String),
            capability: Schema.optionalKey(Schema.String),
            adds: Schema.optionalKey(Schema.String),
            version: Schema.optionalKey(Schema.String),
            digest: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'Null when the catalog published no digest; `terms/show` returns it.',
              }),
            ),
            url: Schema.optionalKey(Schema.String),
            show: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'The `terms/show` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
              }),
            ),
            accept: Schema.optionalKey(
              Schema.Struct({}).annotate({
                description:
                  'The `terms/accept` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
              }),
            ),
          }),
        ),
      ),
    }).annotate({
      description:
        '`onTermsRequired: "ask"` only, when a terms offer ended the turn: the calls to view and accept each provider\'s terms. Nothing here runs for you, and `terms/accept` must only be called after your user explicitly agrees.',
    }),
  ),
}).annotate({
  description:
    'What the run did with Alexandria. `toolkits` and `requireApproval` are what the run resolved to after thread inheritance.',
})

export type AgentExchangeSummary = Schema.Schema.Type<typeof AgentExchangeSummarySchema>

export const MonitorIdParamsSchema = Schema.String.check(Schema.isUUID())

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getMonitorHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MonitorListResponseSchema),
})

export const postMonitorHandler = defineHandler({
  json: Schema.toStandardSchemaV1(MonitorCreateRequestSchema),
  response: Schema.toStandardSchemaV1(MonitorResponseSchema),
})

export const getMonitorMonitorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(MonitorResponseSchema),
})

export const deleteMonitorMonitorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(SuccessResponseSchema),
})

export const patchMonitorMonitorIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) }),
  ),
  json: Schema.toStandardSchemaV1(MonitorUpdateRequestSchema),
  response: Schema.toStandardSchemaV1(MonitorResponseSchema),
})

export const postMonitorMonitorIdRunHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) }),
  ),
  response: Schema.toStandardSchemaV1(MonitorRunResponseSchema),
})

export const getMonitorMonitorIdChecksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ monitorId: Schema.String.check(Schema.isUUID()) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      status: Schema.optionalKey(
        Schema.Literals([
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
  ),
  response: Schema.toStandardSchemaV1(MonitorCheckListResponseSchema),
})

export const getMonitorMonitorIdChecksCheckIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      monitorId: Schema.String.check(Schema.isUUID()),
      checkId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      status: Schema.optionalKey(Schema.Literals(['same', 'new', 'changed', 'removed', 'error'])),
    }),
  ),
  response: Schema.toStandardSchemaV1(MonitorCheckDetailResponseSchema),
})

export const postScrapeHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The URL to scrape',
        }),
      })
      const M1 = ScrapeOptionsSchema
      const M2 = Schema.Struct({
        zeroDataRetention: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
        }),
      })
      const M3 = Schema.Struct({
        alexandria: Schema.optionalKey(
          Schema.Union([
            AlexandriaCallSchema,
            Schema.Array(AlexandriaCallSchema).check(Schema.isMinLength(1), Schema.isMaxLength(10)),
          ]).annotate({
            description:
              'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
          }),
        ),
        domainTools: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
        }),
        toolDetail: Schema.optionalKey(
          Schema.Literals(['compact', 'summary', 'full']).annotate({
            description:
              'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
          }),
        ),
      })
      const isAll = (
        input: unknown,
      ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type & typeof M3.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input) && Schema.is(M3)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
              Schema.decodeUnknownEffect(M3)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ScrapeResponseSchema, AlexandriaScrapeResponseSchema]),
  ),
})

export const postScrapeJobIdInteractHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100000, {
          expected: 'a string of at most 100000 characters',
        }),
      ).annotate({ description: 'Code to execute in the scrape-bound browser sandbox' }),
      language: Schema.Literals(['python', 'node', 'bash'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('node')))
        .annotate({
          description:
            'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
        }),
      timeout: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(300),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(30)))
        .annotate({ description: 'Execution timeout in seconds' }),
      origin: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Optional origin label used for execution telemetry',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      cdpUrl: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
        }),
      ),
      liveViewUrl: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Read-only live view URL for the browser session',
        }),
      ),
      interactiveLiveViewUrl: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Interactive live view URL (viewers can control the browser)',
        }),
      ),
      output: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: "AI agent's final response (only present when using prompt)",
        }),
      ),
      stdout: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Standard output from the code execution',
        }),
      ),
      result: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Standard output (alias for stdout)',
        }),
      ),
      stderr: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Standard error output from the code execution',
        }),
      ),
      exitCode: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Exit code of the executed process',
        }),
      ),
      killed: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the process was killed due to timeout' }),
      ),
      error: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Error message if the code raised an exception',
        }),
      ),
    }),
  ),
})

export const deleteScrapeJobIdInteractHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getScrapeJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ScrapeResponseSchema),
})

export const postParseHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File).annotate({
        description:
          'The file bytes to parse. Supported extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm, .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv.',
      }),
      options: Schema.Struct({
        formats: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.Array(
                Schema.Union([
                  Schema.Struct({ type: Schema.Literal('markdown') }),
                  Schema.Struct({ type: Schema.Literal('summary') }),
                  Schema.Struct({ type: Schema.Literal('html') }),
                  Schema.Struct({ type: Schema.Literal('rawHtml') }),
                  Schema.Struct({ type: Schema.Literal('links') }),
                  Schema.Struct({ type: Schema.Literal('images') }),
                  Schema.Struct({
                    type: Schema.Literal('json'),
                    schema: Schema.optionalKey(
                      Schema.Struct({}).annotate({
                        description:
                          'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
                      }),
                    ),
                    prompt: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'The prompt to use for the JSON output',
                      }),
                    ),
                  }),
                ]),
              ),
            ),
          ).annotate({
            description:
              'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
          }),
        ),
        onlyMainContent: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description:
              'Only return the main content of the page excluding headers, navs, footers, etc.',
          }),
        includeTags: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({ description: 'Tags to include in the output.' }),
        ),
        excludeTags: Schema.optionalKey(
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String)),
          ).annotate({ description: 'Tags to exclude from the output.' }),
        ),
        headers: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: 'Headers to send when additional network requests are required.',
          }),
        ),
        timeout: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isLessThanOrEqualTo(300000))
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(30000)))
          .annotate({
            description:
              'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
          }),
        parsers: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Union([
                Schema.StructWithRest(
                  Schema.Struct({
                    type: Schema.Literal('pdf'),
                    mode: Schema.Literals(['fast', 'auto', 'ocr'])
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed('auto')))
                      .annotate({
                        description:
                          'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
                      }),
                    maxPages: Schema.optionalKey(
                      Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                        .pipe(
                          Schema.decodeTo(
                            Schema.Finite,
                            SchemaTransformation.transform({
                              decode: (input) => Number(input),
                              encode: (output) => String(output),
                            }),
                          ),
                        )
                        .check(
                          Schema.isInt(),
                          Schema.isGreaterThanOrEqualTo(1),
                          Schema.isLessThanOrEqualTo(10000),
                        )
                        .annotate({
                          description: 'Maximum number of pages to parse from the PDF.',
                        }),
                    ),
                    pages: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                      }),
                    blocks: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                      }),
                    pageMarkers: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
                      .annotate({
                        description:
                          'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                      }),
                  }),
                  [Schema.Record(Schema.String, Schema.Unknown)],
                ).check(
                  Schema.makeFilter((input) =>
                    Object.keys(input).every((key) =>
                      ['type', 'mode', 'maxPages', 'pages', 'blocks', 'pageMarkers'].includes(key),
                    ),
                  ),
                ),
              ]),
            ),
          ),
        ).annotate({
          description: 'Controls file parser behavior when relevant (for example PDF parser mode).',
        }),
        skipTlsVerification: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({ description: 'Skip TLS certificate verification when making requests.' }),
        removeBase64Images: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({
            description: 'Remove base64-encoded images from output and keep alt text placeholders.',
          }),
        blockAds: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(true)))
          .annotate({ description: 'Enable ad and cookie popup blocking.' }),
        checkPromptInjection: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
          }),
        redactPII: Schema.Union([
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
          Schema.StructWithRest(
            Schema.Struct({
              mode: Schema.Literals(['accurate', 'aggressive', 'fast'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('accurate')))
                .annotate({
                  description:
                    'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
                }),
              entities: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(RedactPIIEntitySchema)),
                ).annotate({
                  description:
                    'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
                }),
              ),
              replaceStyle: Schema.Literals(['tag', 'mask', 'remove'])
                .pipe(Schema.withDecodingDefaultType(Effect.succeed('tag')))
                .annotate({
                  description:
                    '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
                }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['mode', 'entities', 'replaceStyle'].includes(key),
                ),
              ),
            )
            .annotate({ description: 'Tuning options for PII redaction.' }),
        ])
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
          }),
        proxy: Schema.optionalKey(
          Schema.Literals(['basic', 'auto']).annotate({
            description: 'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
          }),
        ),
        origin: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('api'))).annotate({
          description: 'Origin identifier for analytics and logging.',
        }),
        integration: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({
            description: 'Optional integration identifier.',
          }),
        ),
        auditMetadata: Schema.optionalKey(AuditMetadataSchema),
        zeroDataRetention: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
          .annotate({
            description:
              'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
          }),
      }).annotate({
        description: 'Optional parse options sent as JSON in the multipart `options` field.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ScrapeResponseSchema),
})

export const getParseFormatsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      data: Schema.optionalKey(
        Schema.Struct({
          formats: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                format: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Short name of the format, the canonical extension without the dot.',
                    jsonSchemaExamples: ['docx'],
                  }),
                ),
                kind: Schema.optionalKey(
                  Schema.Literals(['document', 'image']).annotate({
                    description: "Whether the format is parsed as a document or OCR'd as an image.",
                    jsonSchemaExamples: ['document'],
                  }),
                ),
                extensions: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'File extensions accepted for this format, canonical first.',
                    jsonSchemaExamples: [['.docx']],
                  }),
                ),
                mimeTypes: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'MIME types accepted for this format.',
                    jsonSchemaExamples: [
                      ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
                    ],
                  }),
                ),
                available: Schema.optionalKey(
                  Schema.Boolean.annotate({
                    description:
                      'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                    jsonSchemaExamples: [true],
                  }),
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
  json: Schema.toStandardSchemaV1(
    (() => {
      const M0 = Schema.Struct({
        urls: Schema.Array(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
            description: 'The URL to scrape',
          }),
        ),
        webhook: Schema.optionalKey(
          Schema.Struct({
            url: Schema.String.annotate({
              description:
                'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
            }),
            headers: Schema.optionalKey(
              Schema.Record(Schema.String, Schema.String).annotate({
                description: 'Headers to send to the webhook URL.',
              }),
            ),
            metadata: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'Custom metadata that will be included in all webhook payloads for this crawl',
              }),
            ),
            events: Schema.optionalKey(
              Schema.Array(Schema.Literals(['completed', 'page', 'failed', 'started'])).annotate({
                description:
                  'Type of events that should be sent to the webhook URL. (default: all)',
              }),
            ),
          }).annotate({ description: 'A webhook specification object.' }),
        ),
        maxConcurrency: Schema.optionalKey(
          Schema.Number.check(Schema.isInt()).annotate({
            description:
              "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
          }),
        ),
        ignoreInvalidURLs: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(true)),
        ).annotate({
          description:
            'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
        }),
      })
      const M1 = ScrapeOptionsSchema
      const M2 = Schema.Struct({
        zeroDataRetention: Schema.Boolean.pipe(
          Schema.withDecodingDefault(Effect.succeed(false)),
        ).annotate({
          description:
            'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
        }),
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
              Schema.decodeUnknownEffect(M2)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  response: Schema.toStandardSchemaV1(BatchScrapeResponseObjSchema),
})

export const getBatchScrapeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(BatchScrapeStatusResponseObjSchema),
})

export const deleteBatchScrapeIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literal('cancelled').annotate({ jsonSchemaExamples: ['cancelled'] }),
      ),
    }),
  ),
})

export const getBatchScrapeIdErrorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(CrawlErrorsResponseObjSchema),
})

export const getCrawlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(CrawlStatusResponseObjSchema),
})

export const deleteCrawlIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      status: Schema.optionalKey(
        Schema.Literal('cancelled').annotate({ jsonSchemaExamples: ['cancelled'] }),
      ),
    }),
  ),
})

export const getCrawlIdErrorsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(CrawlErrorsResponseObjSchema),
})

export const postCrawlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The base URL to start crawling from',
      }),
      prompt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
        }),
      ),
      excludePaths: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
        )
          .check(Schema.isMaxLength(1000))
          .annotate({
            description:
              'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
          }),
      ),
      includePaths: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2000, {
              expected: 'a string of at most 2000 characters',
            }),
          ),
        )
          .check(Schema.isMaxLength(1000))
          .annotate({
            description:
              'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
          }),
      ),
      maxDiscoveryDepth: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
        }),
      ),
      sitemap: Schema.Literals(['skip', 'include', 'only'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('include')))
        .annotate({
          description:
            "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
        }),
      ignoreQueryParameters: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'Do not re-scrape the same path with different (or none) query parameters',
      }),
      regexOnFullURL: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
      }),
      limit: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(10000)))
        .annotate({ description: 'Maximum number of pages to crawl. Default limit is 10000.' }),
      crawlEntireDomain: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
      }),
      allowExternalLinks: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
      }),
      allowSubdomains: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'Allows the crawler to follow links to subdomains of the main domain.',
      }),
      ignoreRobotsTxt: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
      }),
      robotsUserAgent: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
        }),
      ),
      delay: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
        }),
      ),
      maxConcurrency: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description:
            "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
        }),
      ),
      webhook: Schema.optionalKey(
        Schema.Struct({
          url: Schema.String.annotate({
            description:
              'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
          }),
          headers: Schema.optionalKey(
            Schema.Record(Schema.String, Schema.String).annotate({
              description: 'Headers to send to the webhook URL.',
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description:
                'Custom metadata that will be included in all webhook payloads for this crawl',
            }),
          ),
          events: Schema.optionalKey(
            Schema.Array(Schema.Literals(['completed', 'page', 'failed', 'started'])).annotate({
              description: 'Type of events that should be sent to the webhook URL. (default: all)',
            }),
          ),
        }).annotate({ description: 'A webhook specification object.' }),
      ),
      scrapeOptions: Schema.optionalKey(ScrapeOptionsSchema),
      zeroDataRetention: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CrawlResponseSchema),
})

export const postCrawlParamsPreviewHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The URL to crawl',
      }),
      prompt: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({ description: 'Natural language prompt describing what you want to crawl' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      data: Schema.optionalKey(
        Schema.Struct({
          url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'The URL to crawl',
            }),
          ),
          includePaths: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'URL patterns to include' }),
          ),
          excludePaths: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ description: 'URL patterns to exclude' }),
          ),
          maxDepth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Maximum crawl depth' }),
          ),
          maxDiscoveryDepth: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum discovery depth',
            }),
          ),
          crawlEntireDomain: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to crawl the entire domain' }),
          ),
          allowExternalLinks: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to allow external links' }),
          ),
          allowSubdomains: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to allow subdomains' }),
          ),
          sitemap: Schema.optionalKey(
            Schema.Literals(['skip', 'include']).annotate({
              description: 'Sitemap handling strategy',
            }),
          ),
          ignoreQueryParameters: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to ignore query parameters' }),
          ),
          ignoreRobotsTxt: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether robots.txt rules are ignored' }),
          ),
          robotsUserAgent: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom User-Agent string used for robots.txt evaluation',
            }),
          ),
          deduplicateSimilarURLs: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Whether to deduplicate similar URLs' }),
          ),
          delay: Schema.optionalKey(
            Schema.Number.annotate({ description: 'Delay between requests in milliseconds' }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum number of pages to crawl',
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getCrawlActiveHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        success: Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
        crawls: Schema.optionalKey(
          Schema.Array(
            Schema.StructWithRest(
              Schema.Struct({
                id: Schema.String.check(Schema.isUUID()).annotate({
                  description: 'The unique identifier of the crawl',
                }),
                teamId: Schema.String.annotate({
                  description: 'The ID of the team that owns the crawl',
                }),
                url: Schema.String.check(
                  Schema.makeFilter((input) => URL.canParse(input)),
                ).annotate({ description: 'The origin URL of the crawl' }),
                options: Schema.Struct({
                  scrapeOptions: Schema.optionalKey(ScrapeOptionsSchema),
                }).annotate({ description: 'The crawler options used for this crawl' }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            ).check(Schema.makeFilter((input) => ['status'].every((key) => key in input))),
          ),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(Schema.makeFilter((input) => ['data'].every((key) => key in input))),
  ),
})

export const postMapHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
        description: 'The base URL to start crawling from',
      }),
      search: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
        }),
      ),
      sitemap: Schema.Literals(['skip', 'include', 'only'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('include')))
        .annotate({
          description:
            "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
        }),
      includeSubdomains: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({ description: 'Include subdomains of the website' }),
      ignoreQueryParameters: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({ description: 'Do not return URLs with query parameters' }),
      ignoreCache: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
      }),
      limit: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(100000))
        .pipe(Schema.withDecodingDefault(Effect.succeed(5000)))
        .annotate({ description: 'Maximum number of links to return' }),
      timeout: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Timeout in milliseconds. There is no timeout by default.',
        }),
      ),
      location: Schema.Struct({
        country: Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/))
          .pipe(Schema.withDecodingDefault(Effect.succeed('US')))
          .annotate({
            description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')",
          }),
        languages: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['en-US'] })).annotate({
            description:
              'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
          }),
        ),
      }).annotate({
        description:
          "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
      }),
      auditMetadata: Schema.optionalKey(AuditMetadataSchema),
      threatProtection: Schema.optionalKey(ThreatProtectionOverrideSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(MapResponseSchema),
})

export const postExtractHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      urls: Schema.Array(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The URLs to extract data from. URLs should be in glob format.',
        }),
      ),
      prompt: Schema.optionalKey(
        Schema.String.annotate({ description: 'Prompt to guide the extraction process' }),
      ),
      schema: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
        }),
      ),
      enableWebSearch: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'When true, the extraction will use web search to find additional data',
      }),
      ignoreSitemap: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description: 'When true, sitemap.xml files will be ignored during website scanning',
      }),
      includeSubdomains: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({
        description: 'When true, subdomains of the provided URLs will also be scanned',
      }),
      showSources: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
        description:
          'When true, the sources used to extract the data will be included in the response as `sources` key',
      }),
      scrapeOptions: Schema.optionalKey(ScrapeOptionsSchema),
      ignoreInvalidURLs: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({
        description:
          'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
      }),
      threatProtection: Schema.optionalKey(ThreatProtectionOverrideSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExtractResponseSchema),
})

export const getExtractIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(ExtractStatusResponseSchema),
})

export const getAgentHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      before: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      agents: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
            createdAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            targetHint: Schema.optionalKey(
              Schema.String.annotate({
                description: "Short hint describing the run's target (first URL or prompt)",
              }),
            ),
            origin: Schema.optionalKey(
              Schema.String.annotate({ description: 'Origin of the run (e.g. "api")' }),
            ),
            integration: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Integration identifier, if the run was started with one',
              }),
            ),
            settings: Schema.optionalKey(
              Schema.Struct({
                hidden: Schema.optionalKey(Schema.Boolean),
                starred: Schema.optionalKey(Schema.Boolean),
                label: Schema.optionalKey(Schema.String),
              }),
            ),
            status: Schema.optionalKey(Schema.Literals(['processing', 'completed', 'failed'])),
            options: Schema.optionalKey(
              Schema.Struct({
                urls: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                  ),
                ),
                prompt: Schema.optionalKey(Schema.String),
                schema: Schema.optionalKey(Schema.Struct({})),
                model: Schema.optionalKey(
                  Schema.Literals(['spark-2', 'spark-1-pro', 'spark-1-mini']).annotate({
                    description:
                      'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
                  }),
                ),
                effort: Schema.optionalKey(
                  Schema.Literals(['low', 'medium', 'high']).annotate({
                    description:
                      'Reasoning budget used for the agent run (only present for runs that set effort)',
                  }),
                ),
              }).annotate({ description: 'Options the run was started with' }),
            ),
          }),
        ),
      ),
      next: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Absolute URL of the next page. Only present when more pages exist.',
        }),
      ),
    }),
  ),
})

export const postAgentHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      urls: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({ description: 'Optional list of URLs to constrain the agent to' }),
      ),
      prompt: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 10000, {
          expected: 'a string of at most 10000 characters',
        }),
      ).annotate({ description: 'The prompt describing what data to extract' }),
      schema: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Optional JSON schema to structure the extracted data',
        }),
      ),
      maxCredits: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
        }),
      ),
      strictConstrainToURLs: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'If true, agent will only visit URLs provided in the urls array',
        }),
      ),
      model: Schema.Literals(['spark-2', 'spark-1-mini', 'spark-1-pro'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('spark-2')))
        .annotate({
          description:
            'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
        }),
      effort: Schema.optionalKey(
        Schema.Literals(['low', 'medium', 'high']).annotate({
          description:
            'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
        }),
      ),
      webhook: Schema.Struct({
        url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'The URL to send webhook events to.',
        }),
        headers: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description: 'Headers to send to the webhook URL.',
          }),
        ),
        metadata: Schema.optionalKey(
          Schema.Record(Schema.String, Schema.String).annotate({
            description:
              'Custom metadata that will be included in all webhook payloads for this agent job.',
          }),
        ),
        events: Schema.Array(
          Schema.Literals(['started', 'action', 'completed', 'failed', 'cancelled']),
        )
          .pipe(
            Schema.withDecodingDefault(
              Effect.succeed(['started', 'action', 'completed', 'failed', 'cancelled']),
            ),
          )
          .annotate({
            description: 'The events to send to the webhook URL. Defaults to all events.',
          }),
      }).annotate({
        description:
          'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
      }),
      auditMetadata: Schema.optionalKey(AuditMetadataSchema),
      threatProtection: Schema.optionalKey(ThreatProtectionOverrideSchema),
      threadId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
        }),
      ),
      mode: Schema.Literals(['extract', 'chat'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('extract')))
        .annotate({
          description:
            "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
        }),
      exchange: Schema.StructWithRest(
        Schema.Struct({
          enabled: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
            description:
              'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
          }),
          toolkits: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMaxLength(5))
              .annotate({
                description:
                  'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
              }),
          ),
          maxCalls: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(30),
          )
            .pipe(Schema.withDecodingDefault(Effect.succeed(16)))
            .annotate({ description: 'Most provider calls the agent may make in this turn.' }),
          requireApproval: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description:
              'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
          }),
          approve: Schema.StructWithRest(
            Schema.Struct({
              approvalId: Schema.String.check(Schema.isUUID()).annotate({
                description: 'The `pendingApproval.id` to answer.',
              }),
              callIds: Schema.optionalKey(
                Schema.Array(Schema.String).annotate({
                  description:
                    'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
                }),
              ),
              always: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(false)),
              ).annotate({
                description:
                  'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
              }),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) =>
                  ['approvalId', 'callIds', 'always'].includes(key),
                ),
              ),
            )
            .annotate({
              description:
                'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
            }),
          decline: Schema.optionalKey(
            Schema.StructWithRest(
              Schema.Struct({
                approvalId: Schema.String.check(Schema.isUUID()).annotate({
                  description: 'The `pendingApproval.id` to answer.',
                }),
              }),
              [Schema.Record(Schema.String, Schema.Unknown)],
            )
              .check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) => ['approvalId'].includes(key)),
                ),
              )
              .annotate({
                description:
                  'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
              }),
          ),
          onTermsRequired: Schema.Literals(['skip', 'ask'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('skip')))
            .annotate({
              description:
                "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
            }),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      )
        .check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'enabled',
                'toolkits',
                'maxCalls',
                'requireApproval',
                'approve',
                'decline',
                'onTermsRequired',
              ].includes(key),
            ),
          ),
        )
        .annotate({
          description:
            "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      threadId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description:
            'The thread this run belongs to. Pass it as `threadId` to continue the thread.',
        }),
      ),
      threadTurn: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: "This run's turn in the thread, starting at 1.",
        }),
      ),
    }),
  ),
})

export const getAgentJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      status: Schema.optionalKey(Schema.Literals(['processing', 'completed', 'failed'])),
      data: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description:
            'The extracted data (only present when status is completed). Never set on a failed run, including one that stopped at its credit limit.',
        }),
      ),
      partial: Schema.optionalKey(
        Schema.Unknown.annotate({
          description:
            'Best-effort JSON recovered from an incomplete run. Only present on some failed runs, such as one that reached `maxCredits`; never present while the run is processing. It may be missing rows or fields, so do not treat it as a completed result.',
        }),
      ),
      partialSchemaValid: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            "Whether `partial` validates against the request's JSON schema. Only present when `partial` is present and the request included a `schema`.",
        }),
      ),
      stopReason: Schema.optionalKey(
        Schema.Literal('credit_limit_reached').annotate({
          description:
            'Why a failed run stopped early. `credit_limit_reached` means the run hit its `maxCredits` limit. Only present when status is failed.',
        }),
      ),
      message: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'A note from the agent about the result. In `chat` mode, a follow-up that asks for no new data is answered here instead of in `data`. On a failed credit-limit stop, it may explain what is incomplete.',
        }),
      ),
      model: Schema.Literals(['spark-2', 'spark-1-pro', 'spark-1-mini'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('spark-2')))
        .annotate({
          description:
            'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
        }),
      effort: Schema.optionalKey(
        Schema.Literals(['low', 'medium', 'high']).annotate({
          description:
            'Reasoning budget used for the agent run (only present for runs that set effort)',
        }),
      ),
      error: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Error message (only present when status is failed)',
        }),
      ),
      expiresAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      creditsUsed: Schema.optionalKey(Schema.Number),
      threadId: Schema.optionalKey(
        Schema.String.check(Schema.isUUID()).annotate({
          description: 'The thread this run belongs to.',
        }),
      ),
      threadTurn: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: "This run's turn in the thread, starting at 1.",
        }),
      ),
      mode: Schema.optionalKey(Schema.Literals(['extract', 'chat'])),
      suggestions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            label: Schema.optionalKey(Schema.String),
            prompt: Schema.optionalKey(Schema.String),
          }),
        ).annotate({ description: 'Follow-ups the agent offers for the next turn of the thread.' }),
      ),
      pendingApproval: Schema.optionalKey(AgentPendingApprovalSchema),
      exchange: Schema.optionalKey(AgentExchangeSummarySchema),
    }),
  ),
})

export const deleteAgentJobIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getAgentJobIdTraceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ liveView: Schema.optionalKey(Schema.Literals(['true', 'false'])) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      events: Schema.optionalKey(
        Schema.Array(AgentTraceEventSchema).annotate({
          description:
            'Canonical execution events for the run; group by agent.id, then order each group by producerSequence, which is monotonic per emitting agent. artifact.updated events carry the snapshotId values used by the snapshots endpoint.',
        }),
      ),
      creditsUsed: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Credits consumed so far, capped at maxCredits if one was set.',
        }),
      ),
      activeBrowserSessions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            liveViewUrl: Schema.optionalKey(Schema.String),
            viewport: Schema.optionalKey(
              Schema.Struct({
                width: Schema.optionalKey(Schema.Number),
                height: Schema.optionalKey(Schema.Number),
              }),
            ),
          }),
        ).annotate({
          description: 'Currently active browser sessions (only present when liveView=true).',
        }),
      ),
    }),
  ),
})

export const getAgentJobIdSnapshotsSnapshotIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      jobId: Schema.String.check(Schema.isUUID()),
      snapshotId: Schema.String.check(Schema.isUUID()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      id: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      snapshotId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      snapshot: Schema.optionalKey(
        Schema.String.annotate({
          description:
            "The snapshot content as a JSON-encoded string — the agent's working output artifact at that point in the run.",
        }),
      ),
    }),
  ),
})

export const getTeamCreditUsageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      data: Schema.optionalKey(
        Schema.Struct({
          remainingCredits: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Number of credits remaining for the team',
              jsonSchemaExamples: [1000],
            }),
          ),
          planCredits: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
              jsonSchemaExamples: [500000],
            }),
          ),
          billingPeriodStart: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Start date of the current billing period.',
              jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
            }),
          ),
          billingPeriodEnd: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'End date of the current billing period.',
              jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getTeamCreditUsageHistoricalHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      byApiKey: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      periods: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            startDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Start date of the billing period',
                jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
              }),
            ),
            endDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'End date of the billing period',
                jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
              }),
            ),
            apiKey: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Name of the API key used for the billing period. null if byApiKey is false (default)',
              }),
            ),
            totalCredits: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of credits used in the billing period',
                jsonSchemaExamples: [1000],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getTeamTokenUsageHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      data: Schema.optionalKey(
        Schema.Struct({
          remainingTokens: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Number of tokens remaining for the team',
              jsonSchemaExamples: [1000],
            }),
          ),
          planTokens: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Number of tokens in the plan. This does not include coupon tokens.',
              jsonSchemaExamples: [500000],
            }),
          ),
          billingPeriodStart: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'Start date of the current billing period.',
              jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
            }),
          ),
          billingPeriodEnd: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ).annotate({
              description: 'End date of the current billing period.',
              jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
            }),
          ),
        }),
      ),
    }),
  ),
})

export const getTeamTokenUsageHistoricalHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      byApiKey: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      periods: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            startDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'Start date of the billing period',
                jsonSchemaExamples: ['2025-01-01T00:00:00Z'],
              }),
            ),
            endDate: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({
                description: 'End date of the billing period',
                jsonSchemaExamples: ['2025-01-31T23:59:59Z'],
              }),
            ),
            apiKey: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'Name of the API key used for the billing period. null if byApiKey is false (default)',
              }),
            ),
            totalTokens: Schema.optionalKey(
              Schema.Number.check(Schema.isInt()).annotate({
                description: 'Total number of tokens used in the billing period',
                jsonSchemaExamples: [1000],
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const getTeamQueueStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      jobsInQueue: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of jobs currently in your queue' }),
      ),
      activeJobsInQueue: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of jobs currently active' }),
      ),
      waitingJobsInQueue: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of jobs currently waiting' }),
      ),
      maxConcurrency: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'Maximum number of concurrent active jobs based on your plan',
        }),
      ),
      mostRecentSuccess: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({ description: 'Timestamp of the most recent successful job' }),
      ),
    }),
  ),
})

export const getTeamActivityHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      endpoint: Schema.optionalKey(
        Schema.Literals([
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
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      cursor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      data: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
              }),
            ),
            endpoint: Schema.optionalKey(
              Schema.Literals([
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
              ]).annotate({ description: 'The endpoint used for this job' }),
            ),
            api_version: Schema.optionalKey(
              Schema.String.annotate({
                description: 'The API version used for this request',
                jsonSchemaExamples: ['v1'],
              }),
            ),
            created_at: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ description: 'When the job was created' }),
            ),
            target: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The URL or query that was submitted',
              }),
            ),
          }),
        ),
      ),
      cursor: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Cursor to use for the next page. Null if there are no more results.',
        }),
      ),
      has_more: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether there are more results available' }),
      ),
    }),
  ),
})

export const getTeamThreatProtectionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      data: Schema.optionalKey(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['off', 'normal']).annotate({
              description:
                'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
              jsonSchemaExamples: ['normal'],
            }),
          ),
          riskScoreThreshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
              jsonSchemaExamples: [75],
            }),
          ),
          blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
              jsonSchemaExamples: [['*.risky.example']],
            }),
          ),
          whitelist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Exact domains or globs always allowed. Wins over every other rule.',
              jsonSchemaExamples: [['*.trusted.example']],
            }),
          ),
          blockedTlds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Top-level domains to block outright, lowercase without a leading dot.',
              jsonSchemaExamples: [['zip']],
            }),
          ),
          failurePolicy: Schema.optionalKey(
            Schema.Literals(['open', 'closed']).annotate({
              description:
                'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
              jsonSchemaExamples: ['closed'],
            }),
          ),
          allowRequestOverrides: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
              jsonSchemaExamples: [true],
            }),
          ),
          configured: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the organization has saved a policy (vs. serving defaults).',
              jsonSchemaExamples: [true],
            }),
          ),
          updatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const putTeamThreatProtectionHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      mode: Schema.Literals(['off', 'normal']).annotate({
        description:
          'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
        jsonSchemaExamples: ['normal'],
      }),
      riskScoreThreshold: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(100),
        ).annotate({
          description:
            'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
          jsonSchemaExamples: [75],
        }),
      ),
      blacklist: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
          jsonSchemaExamples: [['*.risky.example']],
        }),
      ),
      whitelist: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Exact domains or globs always allowed. Wins over every other rule.',
          jsonSchemaExamples: [['*.trusted.example']],
        }),
      ),
      blockedTlds: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'Top-level domains to block outright, lowercase without a leading dot.',
          jsonSchemaExamples: [['zip']],
        }),
      ),
      failurePolicy: Schema.optionalKey(
        Schema.Literals(['open', 'closed']).annotate({
          description:
            'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
          jsonSchemaExamples: ['closed'],
        }),
      ),
      allowRequestOverrides: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
          jsonSchemaExamples: [true],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      data: Schema.optionalKey(
        Schema.Struct({
          mode: Schema.optionalKey(
            Schema.Literals(['off', 'normal']).annotate({
              description:
                'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
              jsonSchemaExamples: ['normal'],
            }),
          ),
          riskScoreThreshold: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(100),
            ).annotate({
              description:
                'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
              jsonSchemaExamples: [75],
            }),
          ),
          blacklist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
              jsonSchemaExamples: [['*.risky.example']],
            }),
          ),
          whitelist: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Exact domains or globs always allowed. Wins over every other rule.',
              jsonSchemaExamples: [['*.trusted.example']],
            }),
          ),
          blockedTlds: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Top-level domains to block outright, lowercase without a leading dot.',
              jsonSchemaExamples: [['zip']],
            }),
          ),
          failurePolicy: Schema.optionalKey(
            Schema.Literals(['open', 'closed']).annotate({
              description:
                'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
              jsonSchemaExamples: ['closed'],
            }),
          ),
          allowRequestOverrides: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
              jsonSchemaExamples: [true],
            }),
          ),
          configured: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the organization has saved a policy (vs. serving defaults).',
              jsonSchemaExamples: [true],
            }),
          ),
          updatedAt: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
        }),
      ),
    }),
  ),
})

export const postSearchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.check(
        Schema.makeFilter((input) => [...input].length <= 500, {
          expected: 'a string of at most 500 characters',
        }),
      ).annotate({ description: 'The search query' }),
      limit: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
        .annotate({
          description:
            'Maximum number of results to return (per source type when using multiple sources)',
        }),
      sources: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Struct({
              type: Schema.Literal('web'),
              tbs: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
                }),
              ),
              location: Schema.optionalKey(
                Schema.String.annotate({ description: 'Location parameter for search results' }),
              ),
            }),
            Schema.Struct({ type: Schema.Literal('images') }),
            Schema.Struct({ type: Schema.Literal('news') }),
            Schema.StructWithRest(Schema.Struct({ type: Schema.Literal('alexandria') }), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                Object.keys(input).every((key) => ['type'].includes(key)),
              ),
            ),
          ]),
        ).annotate({
          description:
            'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
        }),
      ),
      domainTools: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
        }),
      ),
      toolDetail: Schema.Literals(['compact', 'summary', 'full'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('compact')))
        .annotate({
          description:
            'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
        }),
      categories: Schema.optionalKey(
        Schema.Array(
          Schema.Union([
            Schema.Struct({ type: Schema.Literal('developer') }),
            Schema.Struct({ type: Schema.Literal('gov') }),
            Schema.Struct({ type: Schema.Literal('research') }),
            Schema.Struct({ type: Schema.Literal('pdf') }),
          ]),
        ).annotate({
          description:
            'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
        }),
      ),
      includeDomains: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ).annotate({
          description:
            'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
        }),
      ),
      excludeDomains: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.isPattern(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ).annotate({
          description:
            'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
        }),
      ),
      tbs: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
        }),
      ),
      location: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
        }),
      ),
      country: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('US'))).annotate({
        description:
          'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
      }),
      safe: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
        }),
      ),
      timeout: Schema.Number.check(Schema.isInt())
        .pipe(Schema.withDecodingDefault(Effect.succeed(60000)))
        .annotate({ description: 'Timeout in milliseconds' }),
      ignoreInvalidURLs: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(false)),
      ).annotate({
        description:
          'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
      }),
      highlights: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description:
          'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
      }),
      enterprise: Schema.optionalKey(
        Schema.Array(Schema.Literals(['anon', 'zdr'])).annotate({
          description:
            'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
        }),
      ),
      scrapeOptions: ScrapeOptionsSchema.pipe(
        Schema.withDecodingDefault(Effect.succeed({})),
      ).annotate({ description: 'Options for scraping search results' }),
      threatProtection: Schema.optionalKey(ThreatProtectionOverrideSchema),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      data: Schema.optionalKey(
        Schema.Struct({
          web: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Title from search result' }),
                ),
                description: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Description from search result' }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL of the search result' }),
                ),
                markdown: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Markdown content if scraping was requested',
                  }),
                ),
                html: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'HTML content if requested in formats',
                  }),
                ),
                rawHtml: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Raw HTML content if requested in formats',
                  }),
                ),
                links: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Links found if requested in formats',
                  }),
                ),
                screenshot: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                  }),
                ),
                audio: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                  }),
                ),
                video: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Struct({
                    title: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    sourceURL: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                      }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The final URL of the page after all redirects have been followed.',
                      }),
                    ),
                    statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    numPages: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                      }),
                    ),
                    totalPages: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                      }),
                    ),
                    error: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }),
                ),
              }),
            ),
          ),
          images: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Title from search result' }),
                ),
                imageUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL of the image' }),
                ),
                imageWidth: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Width of the image',
                  }),
                ),
                imageHeight: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Height of the image',
                  }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL of the search result' }),
                ),
                position: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Position of the search result',
                  }),
                ),
              }),
            ),
          ),
          news: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                title: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Title of the article' }),
                ),
                snippet: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Snippet from the article' }),
                ),
                url: Schema.optionalKey(
                  Schema.String.annotate({ description: 'URL of the article' }),
                ),
                date: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Date of the article' }),
                ),
                imageUrl: Schema.optionalKey(
                  Schema.String.annotate({ description: 'Image URL of the article' }),
                ),
                position: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Position of the article',
                  }),
                ),
                markdown: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Markdown content if scraping was requested',
                  }),
                ),
                html: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'HTML content if requested in formats',
                  }),
                ),
                rawHtml: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description: 'Raw HTML content if requested in formats',
                  }),
                ),
                links: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'Links found if requested in formats',
                  }),
                ),
                screenshot: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                  }),
                ),
                audio: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                  }),
                ),
                video: Schema.optionalKey(
                  Schema.NullOr(Schema.String).annotate({
                    description:
                      'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                  }),
                ),
                metadata: Schema.optionalKey(
                  Schema.Struct({
                    title: Schema.optionalKey(Schema.String),
                    description: Schema.optionalKey(Schema.String),
                    sourceURL: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                      }),
                    ),
                    url: Schema.optionalKey(
                      Schema.String.annotate({
                        description:
                          'The final URL of the page after all redirects have been followed.',
                      }),
                    ),
                    statusCode: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                    numPages: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                      }),
                    ),
                    totalPages: Schema.optionalKey(
                      Schema.Number.check(Schema.isInt()).annotate({
                        description:
                          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                      }),
                    ),
                    error: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  }),
                ),
              }),
            ),
          ),
          tools: Schema.optionalKey(
            Schema.Array(DiscoveredToolSchema).annotate({
              description:
                'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
            }),
          ),
        }).annotate({
          description:
            'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
        }),
      ),
      warning: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description:
            'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
        }),
      ),
      id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the search job' })),
      creditsUsed: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'The number of credits used for the search',
        }),
      ),
    }),
  ),
})

export const postSearchJobIdFeedbackHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
  json: Schema.toStandardSchemaV1(SearchFeedbackRequestSchema),
  response: Schema.toStandardSchemaV1(FeedbackResponseSchema),
})

export const getSearchResearchPapersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      k: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(40))),
      authors: Schema.optionalKey(Schema.String),
      categories: Schema.optionalKey(Schema.String),
      from: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      to: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResearchSearchPapersResponseSchema),
})

export const getSearchResearchPapersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      k: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(4))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Union([ResearchPaperMetadataResponseSchema, ResearchReadPaperResponseSchema]),
  ),
})

export const getSearchResearchPapersIdSimilarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      intent: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      mode: Schema.Literals(['similar', 'citers', 'references']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('similar')),
      ),
      k: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(500))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(40))),
      rerank: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      anchor: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ResearchSimilarPapersResponseSchema),
})

export const getSearchDeveloperHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      k: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      types: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(Schema.Literals(['doc', 'issue', 'pull_request', 'readme'])),
          ),
        ),
      ),
      repos: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sources: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length >= 1, {
                  expected: 'a string of at least 1 character',
                }),
                Schema.makeFilter((input) => [...input].length <= 512, {
                  expected: 'a string of at most 512 characters',
                }),
              ),
            ).check(Schema.isMaxLength(20)),
          ),
        ),
      ),
      skills: Schema.optionalKey(Schema.Literal('only')),
      passages: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(5))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Rust'] })),
      topic: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['async'] })),
      license: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['MIT'] })),
      min_stars: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      max_stars: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
      ),
      archived: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      fork: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeveloperSearchResponseSchema),
})

export const postSearchDeveloperHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      k: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(100),
      ).pipe(Schema.withDecodingDefault(Effect.succeed(10))),
      types: Schema.optionalKey(
        Schema.Array(Schema.Literals(['doc', 'issue', 'pull_request', 'readme'])),
      ),
      repos: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
        }),
      ),
      sources: Schema.optionalKey(
        Schema.Array(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 512, {
              expected: 'a string of at most 512 characters',
            }),
          ),
        )
          .check(Schema.isMaxLength(20))
          .annotate({
            description:
              'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
          }),
      ),
      skills: Schema.optionalKey(
        Schema.Literal('only').annotate({
          description: 'Set to `only` to limit the search to indexed agent-skill files.',
        }),
      ),
      passages: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(5),
      ).pipe(Schema.withDecodingDefault(Effect.succeed(1))),
      language: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
          jsonSchemaExamples: ['Rust'],
        }),
      ),
      topic: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          jsonSchemaExamples: ['async'],
        }),
      ),
      license: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
          jsonSchemaExamples: ['MIT'],
        }),
      ),
      min_stars: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        }),
      ),
      max_stars: Schema.optionalKey(
        Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
          description:
            'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        }),
      ),
      archived: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        }),
      ),
      fork: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DeveloperSearchResponseSchema),
})

export const getSearchGovHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      k: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      jurisdiction: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^us(-[a-zA-Z]{2})?$/)),
      ),
      court: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      courtType: Schema.optionalKey(
        Schema.Literals([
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
      cites: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
      domain: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GovSearchResponseSchema),
})

export const postSearchGovHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.StructWithRest(
      Schema.Struct({
        query: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ description: 'Natural-language question or search phrase.' }),
        k: Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(100),
        )
          .pipe(Schema.withDecodingDefault(Effect.succeed(10)))
          .annotate({ description: 'Number of results to return.' }),
        jurisdiction: Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^us(-[a-zA-Z]{2})?$/)).annotate({
            description:
              'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
          }),
        ),
        court: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
          }),
        ),
        courtType: Schema.optionalKey(
          Schema.Literals([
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
          ]).annotate({
            description:
              'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
          }),
        ),
        cites: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({
            description:
              'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
          }),
        ),
        domain: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ).annotate({ description: 'Keep only pages from one site, such as `irs.gov`.' }),
        ),
      }),
      [Schema.Record(Schema.String, Schema.Unknown)],
    ).check(
      Schema.makeFilter((input) =>
        Object.keys(input).every((key) =>
          ['query', 'k', 'jurisdiction', 'court', 'courtType', 'cites', 'domain'].includes(key),
        ),
      ),
    ),
  ),
  response: Schema.toStandardSchemaV1(GovSearchResponseSchema),
})

export const getInteractHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.optionalKey(Schema.Literals(['active', 'destroyed'])) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      sessions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            status: Schema.optionalKey(Schema.Literals(['active', 'destroyed'])),
            cdpUrl: Schema.optionalKey(Schema.String),
            liveViewUrl: Schema.optionalKey(Schema.String),
            interactiveLiveViewUrl: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'URL to interact with the interact session in real time (click, type, scroll)',
              }),
            ),
            streamWebView: Schema.optionalKey(Schema.Boolean),
            createdAt: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
            lastActivity: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const postInteractHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      ttl: Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(30),
        Schema.isLessThanOrEqualTo(3600),
      )
        .pipe(Schema.withDecodingDefault(Effect.succeed(300)))
        .annotate({ description: 'Total time-to-live in seconds for the interact session' }),
      activityTtl: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(10),
          Schema.isLessThanOrEqualTo(3600),
        ).annotate({
          description: 'Time in seconds before the session is destroyed due to inactivity',
        }),
      ),
      streamWebView: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
        { description: 'Whether to stream a live view of the browser' },
      ),
      blockAds: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate({
        description:
          "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
      }),
      profile: Schema.Struct({
        name: Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 128, {
            expected: 'a string of at most 128 characters',
          }),
        ).annotate({
          description: 'A name for the profile. Sessions with the same name share storage.',
        }),
        saveChanges: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
          {
            description:
              'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
          },
        ),
      }).annotate({
        description:
          'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
      }),
      location: Schema.optionalKey(
        Schema.StructWithRest(
          Schema.Struct({
            country: Schema.String.annotate({
              description:
                'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
              jsonSchemaExamples: ['GB'],
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        )
          .check(
            Schema.makeFilter((input) =>
              Object.keys(input).every((key) => ['country'].includes(key)),
            ),
          )
          .annotate({
            description:
              "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
          }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      id: Schema.optionalKey(
        Schema.String.annotate({ description: 'The unique session identifier' }),
      ),
      cdpUrl: Schema.optionalKey(
        Schema.String.annotate({
          description: 'WebSocket URL for Chrome DevTools Protocol access',
        }),
      ),
      liveViewUrl: Schema.optionalKey(
        Schema.String.annotate({ description: 'URL to view the interact session in real time' }),
      ),
      interactiveLiveViewUrl: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'URL to interact with the interact session in real time (click, type, scroll)',
        }),
      ),
      expiresAt: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'When the session will expire based on TTL' }),
      ),
    }),
  ),
})

export const postInteractSessionIdExecuteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      code: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 100000, {
          expected: 'a string of at most 100000 characters',
        }),
      ).annotate({ description: 'Code to execute in the browser sandbox' }),
      language: Schema.Literals(['python', 'node', 'bash'])
        .pipe(Schema.withDecodingDefault(Effect.succeed('node')))
        .annotate({
          description:
            'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
        }),
      timeout: Schema.optionalKey(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(300),
        ).annotate({ description: 'Execution timeout in seconds' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      stdout: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Standard output from the code execution',
        }),
      ),
      result: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Standard output (alias for stdout)',
        }),
      ),
      stderr: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Standard error output from the code execution',
        }),
      ),
      exitCode: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'Exit code of the executed process',
        }),
      ),
      killed: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Whether the process was killed due to timeout' }),
      ),
      error: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Error message if the code raised an exception',
        }),
      ),
    }),
  ),
})

export const deleteInteractSessionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ sessionId: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      success: Schema.optionalKey(Schema.Boolean),
      sessionDurationMs: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Total session duration in milliseconds',
        }),
      ),
      creditsBilled: Schema.optionalKey(
        Schema.Number.annotate({ description: 'Number of credits billed for the session' }),
      ),
    }),
  ),
})

export const postSupportAskHandler = defineHandler({
  json: Schema.toStandardSchemaV1(SupportAskRequestSchema),
  response: Schema.toStandardSchemaV1(SupportAskResponseSchema),
})

export const postFeedbackHandler = defineHandler({
  json: Schema.toStandardSchemaV1(EndpointFeedbackRequestSchema),
  response: Schema.toStandardSchemaV1(FeedbackResponseSchema),
})
