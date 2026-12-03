import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AuditMetadataSchema = Type.Object(
  {
    username: Type.String({
      maxLength: 1024,
      description: 'The username associated with the request.',
    }),
  },
  {
    ref: 'AuditMetadata',
    additionalProperties: false,
    description:
      'User attribution included with SIEM logging events when SIEM Logging is enabled for the organization.',
  },
)

export type AuditMetadata = Static<typeof AuditMetadataSchema>

export const AgentTraceAgentSchema = Type.Object(
  {
    id: Type.String({ format: 'uuid' }),
    role: Type.Union([
      Type.Literal('orchestrator'),
      Type.Literal('subagent'),
      Type.Literal('system'),
    ]),
    name: Type.String(),
    parentId: Type.Optional(
      Type.String({
        format: 'uuid',
        description: 'ID of the parent agent (present on subagents).',
      }),
    ),
  },
  { ref: 'AgentTraceAgent', description: 'Identity of the agent that emitted the event.' },
)

export type AgentTraceAgent = Static<typeof AgentTraceAgentSchema>

export const AgentTraceErrorSchema = Type.Object(
  {
    code: Type.Union([
      Type.Literal('cancelled'),
      Type.Literal('credit_limit_reached'),
      Type.Literal('parent_finished'),
      Type.Literal('refused'),
      Type.Literal('internal'),
    ]),
    source: Type.Union([
      Type.Literal('agent'),
      Type.Literal('tool'),
      Type.Literal('billing'),
      Type.Literal('system'),
    ]),
    retryable: Type.Boolean(),
    message: Type.String(),
  },
  {
    ref: 'AgentTraceError',
    description: 'Structured error attached to terminal and error events.',
  },
)

export type AgentTraceError = Static<typeof AgentTraceErrorSchema>

export const AgentTraceArtifactSchema = Type.Object(
  {
    kind: Type.Union([
      Type.Literal('json'),
      Type.Literal('markdown'),
      Type.Literal('html'),
      Type.Literal('screenshot'),
      Type.Literal('text'),
    ]),
    artifactId: Type.String(),
    path: Type.Optional(
      Type.String({ description: 'Workspace path of the artifact, e.g. /workspace/data.json.' }),
    ),
    snapshotId: Type.String({
      format: 'uuid',
      description:
        "Pass to GET /agent/{jobId}/snapshots/{snapshotId} to fetch this snapshot's content.",
    }),
    change: Type.Union([
      Type.Literal('init'),
      Type.Literal('partial'),
      Type.Literal('append'),
      Type.Literal('modify'),
      Type.Literal('update'),
    ]),
    changedFields: Type.Optional(Type.Array(Type.String())),
    itemCount: Type.Optional(Type.Integer()),
    sourceToolCallId: Type.Optional(
      Type.String({ description: 'The tool call that produced this change, when applicable.' }),
    ),
  },
  { ref: 'AgentTraceArtifact', description: 'Descriptor for a change to an output artifact.' },
)

export type AgentTraceArtifact = Static<typeof AgentTraceArtifactSchema>

export const AgentTraceEventSchema = Type.Union(
  [
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('run.started', { description: 'Emitted when the run starts.' }),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('run.cancel_requested', {
        description: 'Emitted when cancellation is requested (via DELETE /agent/{jobId}).',
      }),
      reason: Type.Literal('user'),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('run.finished', { description: 'Terminal event for the run.' }),
      outcome: Type.Union([
        Type.Literal('succeeded'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
        Type.Literal('refused'),
        Type.Literal('credit_limit_reached'),
      ]),
      error: Type.Union([AgentTraceErrorSchema, Type.Null()]),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('agent.started', {
        description: 'Emitted when an agent (orchestrator or subagent) starts.',
      }),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('agent.finished', { description: 'Emitted when an agent finishes.' }),
      outcome: Type.Union([
        Type.Literal('succeeded'),
        Type.Literal('failed'),
        Type.Literal('cancelled'),
        Type.Literal('refused'),
      ]),
      durationMs: Type.Integer(),
      error: Type.Union([AgentTraceErrorSchema, Type.Null()]),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('browser.session.started', {
        description: 'Emitted when a browser session starts.',
      }),
      sessionId: Type.String(),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('browser.session.finished', {
        description: 'Emitted when a browser session finishes.',
      }),
      sessionId: Type.String(),
      durationMs: Type.Integer(),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('progress.reported', {
        description: 'Emitted when the orchestrator reports progress.',
      }),
      phase: Type.Union([
        Type.Literal('planning'),
        Type.Literal('working'),
        Type.Literal('finalizing'),
      ]),
      message: Type.String(),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('reasoning.summary', {
        description: "A summary of the agent's reasoning.",
      }),
      text: Type.String(),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('tool_call.started', { description: 'Emitted when a tool call starts.' }),
      toolCallId: Type.String(),
      toolName: Type.String(),
      parameters: Type.Any({ description: 'The input passed to the tool (arbitrary JSON).' }),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('tool_call.finished', {
        description: 'Emitted when a tool call finishes.',
      }),
      toolCallId: Type.String(),
      toolName: Type.String(),
      result: Type.Any({ description: 'The result returned by the tool (arbitrary JSON).' }),
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('artifact.updated', {
        description: 'Emitted when an output artifact changes.',
      }),
      artifact: AgentTraceArtifactSchema,
    }),
    Type.Object({
      schemaVersion: Type.Literal(1),
      eventId: Type.String({ format: 'uuid', description: 'Unique ID of this event.' }),
      runId: Type.String({
        format: 'uuid',
        description: 'The agent job ID this event belongs to.',
      }),
      occurredAt: Type.String({ format: 'date-time' }),
      producerSequence: Type.Integer({
        description: 'Monotonic sequence number from the emitting agent; order events by it.',
      }),
      agent: AgentTraceAgentSchema,
      type: Type.Literal('error.occurred', {
        description: 'Emitted when a non-fatal error occurs during the run.',
      }),
      error: AgentTraceErrorSchema,
    }),
  ],
  {
    ref: 'AgentTraceEvent',
    description:
      'A canonical execution event from an agent run. Every event carries the envelope fields schemaVersion, eventId, runId, occurredAt, producerSequence and agent; the type field discriminates the variant. usage.recorded events are internal and never exposed, and agent.started events omit the model field.',
  },
)

export type AgentTraceEvent = Static<typeof AgentTraceEventSchema>

export const SuccessResponseSchema = Type.Object(
  { success: Type.Optional(Type.Boolean({ examples: [true] })) },
  { ref: 'SuccessResponse' },
)

export type SuccessResponse = Static<typeof SuccessResponseSchema>

export const MonitorScheduleSchema = Type.Object(
  {
    cron: Type.Optional(
      Type.String({
        description: 'Five-field cron expression. Minimum interval is 5 minutes.',
        examples: ['*/30 * * * *'],
      }),
    ),
    text: Type.Optional(
      Type.String({
        description:
          'Natural language schedule. Supported examples include `every 30 minutes`, `every 15 minutes starting at :07`, `hourly`, `every 2 hours`, `daily`, `daily at 9:00`, `daily at 9am`, `daily at 5:30 PM`, and `weekly`.',
        examples: ['every 30 minutes'],
      }),
    ),
    timezone: Type.Optional(
      Type.String({
        description: 'IANA timezone for the schedule.',
        examples: ['UTC'],
        default: 'UTC',
      }),
    ),
  },
  {
    ref: 'MonitorSchedule',
    description: 'Schedule for monitor checks. Provide either `cron` or `text`.',
  },
)

export type MonitorSchedule = Static<typeof MonitorScheduleSchema>

export const MonitorWebhookSchema = Type.Object(
  {
    url: Type.String({ format: 'uri', description: 'The URL to send monitor webhooks to.' }),
    headers: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Headers to send to the webhook URL.',
      }),
    ),
    metadata: Type.Optional(
      Type.Any({ description: 'Custom metadata included in webhook payloads.' }),
    ),
    events: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('monitor.page'), Type.Literal('monitor.check.completed')]),
        { description: 'Monitor webhook events to receive. Defaults to all monitor events.' },
      ),
    ),
  },
  {
    ref: 'MonitorWebhook',
    description: 'Webhook destination for monitor page and check completion events.',
  },
)

export type MonitorWebhook = Static<typeof MonitorWebhookSchema>

export const MonitorNotificationSchema = Type.Object(
  {
    email: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean({ default: false })),
        recipients: Type.Optional(Type.Array(Type.String({ format: 'email' }), { maxItems: 25 })),
        includeDiffs: Type.Optional(
          Type.Boolean({
            description: 'Include changed page details in email summaries.',
            default: false,
          }),
        ),
      }),
    ),
  },
  { ref: 'MonitorNotification' },
)

export type MonitorNotification = Static<typeof MonitorNotificationSchema>

export const FormatsSchema = Type.Array(
  Type.Union([
    Type.Object({ type: Type.Literal('markdown') }),
    Type.Object({ type: Type.Literal('summary') }),
    Type.Object({ type: Type.Literal('html') }),
    Type.Object({ type: Type.Literal('rawHtml') }),
    Type.Object({ type: Type.Literal('rawBase64') }),
    Type.Object({ type: Type.Literal('links') }),
    Type.Object({ type: Type.Literal('images') }),
    Type.Object(
      {
        type: Type.Literal('attributes'),
        selectors: Type.Array(
          Type.Object(
            {
              selector: Type.String({ description: 'CSS selector to find elements.' }),
              attribute: Type.String({
                description: 'Attribute name to extract (for example `data-vehicle-name` or `id`).',
              }),
            },
            { additionalProperties: false },
          ),
          { description: 'The elements and attributes to extract.' },
        ),
      },
      {
        description:
          'Extract attribute values from the elements that match CSS selectors. Returns the values in the response `attributes` field.',
      },
    ),
    Type.Object({
      type: Type.Literal('screenshot'),
      fullPage: Type.Optional(
        Type.Boolean({
          description:
            'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
          default: false,
        }),
      ),
      quality: Type.Optional(
        Type.Integer({
          description: 'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
        }),
      ),
      viewport: Type.Optional(
        Type.Object({
          width: Type.Integer({ description: 'The width of the viewport in pixels' }),
          height: Type.Integer({ description: 'The height of the viewport in pixels' }),
        }),
      ),
    }),
    Type.Object({
      type: Type.Literal('json'),
      schema: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
          },
        ),
      ),
      prompt: Type.Optional(Type.String({ description: 'The prompt to use for the JSON output' })),
      checkPromptInjection: Type.Optional(
        Type.Boolean({
          description:
            'Deprecated: use the top-level `checkPromptInjection` scrape option, which this value is merged into. Defaults to false.',
          deprecated: true,
          default: false,
        }),
      ),
    }),
    Type.Object({
      type: Type.Literal('changeTracking'),
      modes: Type.Optional(
        Type.Array(Type.Union([Type.Literal('git-diff'), Type.Literal('json')]), {
          description:
            "The mode to use for change tracking. 'git-diff' provides a detailed diff, and 'json' compares extracted JSON data.",
        }),
      ),
      schema: Type.Optional(
        Type.Object(
          {},
          {
            description:
              "Schema for JSON extraction when using 'json' mode. Defines the structure of data to extract and compare. Must conform to [JSON Schema](https://json-schema.org/).",
          },
        ),
      ),
      prompt: Type.Optional(
        Type.String({
          description:
            "Prompt to use for change tracking when using 'json' mode. If not provided, the default prompt will be used.",
        }),
      ),
      tag: Type.Optional(
        Type.Union([
          Type.String({
            description:
              'Tag to use for change tracking. Tags can separate change tracking history into separate "branches", where change tracking with a specific tagwill only compare to scrapes made in the same tag. If not provided, the default tag (null) will be used.',
            default: null,
          }),
          Type.Null(),
        ]),
      ),
    }),
    Type.Object({ type: Type.Literal('branding') }),
    Type.Object({ type: Type.Literal('product') }),
    Type.Object({ type: Type.Literal('menu') }),
    Type.Object(
      { type: Type.Literal('audio') },
      {
        description:
          'Extract audio (MP3) from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
      },
    ),
    Type.Object(
      { type: Type.Literal('video') },
      {
        description:
          'Extract best-quality video from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
      },
    ),
    Type.Object(
      {
        type: Type.Literal('question'),
        question: Type.String({
          maxLength: 10000,
          description: 'The question to answer about the page. Maximum 10,000 characters.',
        }),
      },
      {
        description:
          'Ask a natural-language question about the page. Returns the answer in the response `answer` field.',
      },
    ),
    Type.Object(
      {
        type: Type.Literal('highlights'),
        query: Type.String({
          maxLength: 10000,
          description:
            'The text-selection query to run against the page. Maximum 10,000 characters.',
        }),
      },
      {
        description:
          'Find relevant source text from the page. Returns the selected text in the response `highlights` field.',
      },
    ),
  ]),
  {
    ref: 'Formats',
    description:
      "Output formats to include in the response. You can specify one or more formats, either as strings (e.g., `'markdown'`) or as objects with additional options (e.g., `{ type: 'json', schema: {...} }`). Some formats require specific options to be set. Example: `['markdown', { type: 'json', schema: {...} }]`.",
  },
)

export type Formats = Static<typeof FormatsSchema>

export const RedactPIIEntitySchema = Type.Union(
  [
    Type.Literal('PERSON'),
    Type.Literal('EMAIL'),
    Type.Literal('PHONE'),
    Type.Literal('LOCATION'),
    Type.Literal('FINANCIAL'),
    Type.Literal('SECRET'),
  ],
  {
    ref: 'RedactPIIEntity',
    description: 'Public PII entity buckets supported by Firecrawl redaction.',
  },
)

export type RedactPIIEntity = Static<typeof RedactPIIEntitySchema>

export const RedactPIIOptionsSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union([Type.Literal('accurate'), Type.Literal('aggressive'), Type.Literal('fast')], {
        description:
          'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
        default: 'accurate',
      }),
    ),
    entities: Type.Optional(
      Type.Array(RedactPIIEntitySchema, {
        description:
          'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
      }),
    ),
    replaceStyle: Type.Optional(
      Type.Union([Type.Literal('tag'), Type.Literal('mask'), Type.Literal('remove')], {
        description:
          '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
        default: 'tag',
      }),
    ),
  },
  {
    ref: 'RedactPIIOptions',
    additionalProperties: false,
    description: 'Tuning options for PII redaction.',
  },
)

export type RedactPIIOptions = Static<typeof RedactPIIOptionsSchema>

export const ThreatProtectionOverrideSchema = Type.Object(
  {
    mode: Type.Optional(
      Type.Union([Type.Literal('off'), Type.Literal('normal')], {
        description:
          'URL scanning mode for this request. `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
      }),
    ),
    riskScoreThreshold: Type.Optional(
      Type.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'Normalized risk score (0–100) at or above which a classifier verdict blocks the URL. Lower is stricter.',
        examples: [75],
      }),
    ),
    blacklist: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 1000,
        description:
          'Domains to always block, as plain domains (`example.com`) or wildcard globs (`*.example.com`). No protocol, path, or port.',
      }),
    ),
    whitelist: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 1000,
        description:
          'Domains to always allow, as plain domains or wildcard globs. Wins over every other rule.',
      }),
    ),
    blockedTlds: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 1000,
        description:
          'Top-level domains to block outright, lowercase without the leading dot (e.g. `zip`).',
      }),
    ),
    failurePolicy: Type.Optional(
      Type.Union([Type.Literal('open'), Type.Literal('closed')], {
        description:
          "What to do when the classifier can't be reached: `closed` blocks the request, `open` allows it.",
      }),
    ),
  },
  {
    ref: 'ThreatProtectionOverride',
    description:
      "Per-request [Threat Protection](https://docs.firecrawl.dev/features/threat-protection) override. Fields you provide replace the corresponding fields of your organization's policy for this request only; omitted fields keep their organization-level values. Requires Threat Protection to be enabled for your team (enterprise feature) — otherwise the request is rejected with a 403. If your organization has disabled request overrides, any request that includes this object is rejected with a 403. If Threat Protection is enforced for your team, `mode` may not be set to `off`.",
  },
)

export type ThreatProtectionOverride = Static<typeof ThreatProtectionOverrideSchema>

export const ScrapeOptionsSchema = Type.Object(
  {
    formats: Type.Optional(FormatsSchema),
    onlyMainContent: Type.Optional(
      Type.Boolean({
        description:
          'Only return the main content of the page excluding headers, navs, footers, etc. This is a deterministic HTML-level filter applied before markdown is generated; no LLM is involved.',
        default: true,
      }),
    ),
    onlyCleanContent: Type.Optional(
      Type.Boolean({
        description:
          "Beta. Run an additional LLM-based pass over the generated markdown to remove residual boilerplate that `onlyMainContent` can miss (cookie banners, ad blocks, social share widgets, breadcrumbs, newsletter signups, comment sections, related-article lists). Headings, lists, tables, code blocks, image references, and inline links are preserved. Can be combined with `onlyMainContent` (the most common setup) or used on its own. Skipped with a warning when the markdown exceeds the cleaning model's output token limit (the original markdown is preserved). Not supported on zero-data-retention requests.",
        default: false,
      }),
    ),
    includeTags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags to include in the output.' }),
    ),
    excludeTags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags to exclude from the output.' }),
    ),
    maxAge: Type.Optional(
      Type.Integer({
        description:
          'Returns a cached version of the page if it is younger than this age in milliseconds. If a cached version of the page is older than this value, the page will be scraped. If you do not need extremely fresh data, enabling this can speed up your scrapes by 500%. Defaults to 2 days.',
        default: 172800000,
      }),
    ),
    minAge: Type.Optional(
      Type.Integer({
        description:
          'When set, the request only checks the cache and never triggers a fresh scrape. The value is in milliseconds and specifies the minimum age the cached data must be. If matching cached data exists, it is returned instantly. If no cached data is found, a 404 with error code SCRAPE_NO_CACHED_DATA is returned. Set to 1 to accept any cached data regardless of age.',
      }),
    ),
    headers: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'Headers to send with the request. Can be used to send cookies, user-agent, etc.',
        },
      ),
    ),
    waitFor: Type.Optional(
      Type.Integer({
        maximum: 60000,
        description:
          "Specify a delay in milliseconds before fetching the content, allowing the page sufficient time to load. This waiting time is in addition to Firecrawl's smart wait feature.",
        default: 0,
      }),
    ),
    mobile: Type.Optional(
      Type.Boolean({
        description:
          'Set to true if you want to emulate scraping from a mobile device. Useful for testing responsive pages and taking mobile screenshots.',
        default: false,
      }),
    ),
    skipTlsVerification: Type.Optional(
      Type.Boolean({
        description: 'Skip TLS certificate verification when making requests.',
        default: true,
      }),
    ),
    timeout: Type.Optional(
      Type.Integer({
        minimum: 1000,
        maximum: 300000,
        description:
          'Timeout in milliseconds for the request. Minimum is 1000 (1 second). Default is 60000 (60 seconds). Maximum is 300000 (300 seconds).',
        default: 60000,
      }),
    ),
    parsers: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Union([Type.Literal('pdf'), Type.Literal('image')], {
            description:
              'Shorthand for a parser object with default options. `"pdf"` is the same as `{ "type": "pdf" }`.',
          }),
          Type.Object(
            {
              type: Type.Literal('pdf'),
              mode: Type.Optional(
                Type.Union([Type.Literal('fast'), Type.Literal('auto'), Type.Literal('ocr')], {
                  description:
                    'PDF parsing mode. "fast": text-based extraction only (embedded text, fastest). "auto" (default): attempts fast extraction first, falls back to OCR if needed. "ocr": forces OCR parsing on every page.',
                  default: 'auto',
                }),
              ),
              maxPages: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 10000,
                  description:
                    'Maximum number of pages to parse from the PDF. Must be a positive integer up to 10000.',
                }),
              ),
              pages: Type.Optional(
                Type.Boolean({
                  description:
                    'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                  default: false,
                }),
              ),
              blocks: Type.Optional(
                Type.Boolean({
                  description:
                    'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                  default: false,
                }),
              ),
              pageMarkers: Type.Optional(
                Type.Boolean({
                  description:
                    'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                  default: false,
                }),
              ),
            },
            { additionalProperties: false },
          ),
          Type.Object(
            { type: Type.Literal('image') },
            {
              additionalProperties: false,
              description:
                'Image OCR parser. It has no options. The PDF options (`mode`, `maxPages`, `pages`, `blocks`, `pageMarkers`) do not apply to images.',
            },
          ),
        ]),
        {
          description:
            'Controls how files are processed during scraping. Each item is a parser name (`"pdf"` or `"image"`) or a parser object. Both parsers are on by default.\n\n - **pdf**: PDF content is extracted and converted to markdown format, with billing based on the number of pages (1 credit per page).\n - **image**: Raster images (PNG, JPEG, JPEG 2000, TIFF, GIF, BMP, WebP, AVIF) are OCR\'d as one-page documents and converted to markdown. SVG and HEIC are not supported.\n\nIf you pass a list, parsers that are not in the list are off. For example, `["pdf"]` turns off image OCR, so image URLs fail as unsupported files. When an empty array is passed, the PDF file is returned in base64 encoding with a flat rate of 1 credit for the entire PDF.',
          default: ['pdf', 'image'],
        },
      ),
    ),
    actions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Union([
            Type.Object(
              {
                type: Type.Literal('wait', {
                  description: 'Wait for a specified amount of milliseconds',
                }),
                milliseconds: Type.Integer({
                  minimum: 1,
                  description: 'Number of milliseconds to wait',
                }),
              },
              { additionalProperties: false },
            ),
            Type.Object(
              {
                type: Type.Literal('wait', {
                  description: 'Wait for a specific element to appear',
                }),
                selector: Type.String({
                  description: 'CSS selector to wait for',
                  examples: ['#my-element'],
                }),
              },
              { additionalProperties: false },
            ),
          ]),
          Type.Object({
            type: Type.Literal('screenshot', {
              description:
                "Take a screenshot. The links will be in the response's `actions.screenshots` array.",
            }),
            fullPage: Type.Optional(
              Type.Boolean({
                description:
                  'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
                default: false,
              }),
            ),
            quality: Type.Optional(
              Type.Integer({
                description:
                  'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
              }),
            ),
            viewport: Type.Optional(
              Type.Object({
                width: Type.Integer({ description: 'The width of the viewport in pixels' }),
                height: Type.Integer({ description: 'The height of the viewport in pixels' }),
              }),
            ),
          }),
          Type.Object({
            type: Type.Literal('click', { description: 'Click on an element' }),
            selector: Type.String({
              description: 'Query selector to find the element by',
              examples: ['#load-more-button'],
            }),
            all: Type.Optional(
              Type.Boolean({
                description:
                  'Clicks all elements matched by the selector, not just the first one. Does not throw an error if no elements match the selector.',
                default: false,
              }),
            ),
          }),
          Type.Object({
            type: Type.Literal('write', {
              description:
                "Write text into an input field, text area, or contenteditable element. Note: You must first focus the element using a 'click' action before writing. The text will be typed character by character to simulate keyboard input.",
            }),
            text: Type.String({ description: 'Text to type', examples: ['Hello, world!'] }),
          }),
          Type.Object(
            {
              type: Type.Literal('press', { description: 'Press a key on the page' }),
              key: Type.String({ description: 'Key to press', examples: ['Enter'] }),
            },
            {
              description:
                'Press a key on the page. See https://asawicki.info/nosense/doc/devices/keyboard/key_codes.html for key codes.',
            },
          ),
          Type.Object({
            type: Type.Literal('scroll', { description: 'Scroll the page or a specific element' }),
            direction: Type.Optional(
              Type.Union([Type.Literal('up'), Type.Literal('down')], {
                description: 'Direction to scroll',
                default: 'down',
              }),
            ),
            selector: Type.Optional(
              Type.String({
                description: 'Query selector for the element to scroll',
                examples: ['#my-element'],
              }),
            ),
          }),
          Type.Object({
            type: Type.Literal('scrape', {
              description: 'Scrape the current page content, returns the url and the html.',
            }),
          }),
          Type.Object({
            type: Type.Literal('executeJavascript', {
              description: 'Execute JavaScript code on the page',
            }),
            script: Type.String({
              description: 'JavaScript code to execute',
              examples: ["document.querySelector('.button').click();"],
            }),
          }),
          Type.Object({
            type: Type.Literal('pdf', {
              description:
                'Generate a PDF of the current page. The PDF will be returned in the `actions.pdfs` array of the response.',
            }),
            format: Type.Optional(
              Type.Union(
                [
                  Type.Literal('A0'),
                  Type.Literal('A1'),
                  Type.Literal('A2'),
                  Type.Literal('A3'),
                  Type.Literal('A4'),
                  Type.Literal('A5'),
                  Type.Literal('A6'),
                  Type.Literal('Letter'),
                  Type.Literal('Legal'),
                  Type.Literal('Tabloid'),
                  Type.Literal('Ledger'),
                ],
                { description: 'The page size of the resulting PDF', default: 'Letter' },
              ),
            ),
            landscape: Type.Optional(
              Type.Boolean({
                description: 'Whether to generate the PDF in landscape orientation',
                default: false,
              }),
            ),
            scale: Type.Optional(
              Type.Number({ description: 'The scale multiplier of the resulting PDF', default: 1 }),
            ),
          }),
        ]),
        { description: 'Actions to perform on the page before grabbing the content' },
      ),
    ),
    location: Type.Optional(
      Type.Object(
        {
          country: Type.Optional(
            Type.String({
              pattern: '^[A-Z]{2}$',
              description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')",
              default: 'US',
            }),
          ),
          languages: Type.Optional(
            Type.Array(Type.String({ examples: ['en-US'] }), {
              description:
                'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
            }),
          ),
        },
        {
          description:
            "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
        },
      ),
    ),
    removeBase64Images: Type.Optional(
      Type.Boolean({
        description:
          "Removes all base 64 images from the markdown output, which may be overwhelmingly long. This does not affect html or rawHtml formats. The image's alt text remains in the output, but the URL is replaced with a placeholder.",
        default: true,
      }),
    ),
    blockAds: Type.Optional(
      Type.Boolean({
        description: 'Enables ad-blocking and cookie popup blocking.',
        default: true,
      }),
    ),
    proxy: Type.Optional(
      Type.Union([Type.Literal('basic'), Type.Literal('enhanced'), Type.Literal('auto')], {
        description:
          'Specifies the type of proxy to use.\n\n - **basic**: Proxies for scraping sites with none to basic anti-bot solutions. Fast and usually works.\n - **enhanced**: Enhanced proxies for scraping sites with advanced anti-bot solutions. Slower, but more reliable on certain sites. Billed at the same credit cost as basic.\n - **auto**: Firecrawl will automatically retry scraping with enhanced proxies if the basic proxy fails. Enhanced proxies carry no credit surcharge, so either way only the regular cost is billed.',
        default: 'auto',
      }),
    ),
    storeInCache: Type.Optional(
      Type.Boolean({
        description:
          'If true, the page will be stored in the Firecrawl index and cache. Setting this to false is useful if your scraping activity may have data protection concerns. Using some parameters associated with sensitive scraping (e.g. actions, headers) will force this parameter to be false.',
        default: true,
      }),
    ),
    lockdown: Type.Optional(
      Type.Boolean({
        description:
          "If true, serves the request from Firecrawl's cache only and never makes an outbound request to the target URL. Designed for compliance-constrained or air-gapped environments where the scrape request itself could leak sensitive information. On cache miss, returns a 404 with error code SCRAPE_LOCKDOWN_CACHE_MISS (the URL is never logged on miss). Lockdown requests are treated as zero data retention. Default maxAge is extended to 2 years so existing cached pages remain eligible. Billed at 5 credits on hit, 1 credit on cache miss.",
        default: false,
      }),
    ),
    checkPromptInjection: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, scans the page content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. Works with any format except rawBase64. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the scrape continues with a warning and the check is not billed.',
        default: false,
      }),
    ),
    redactPII: Type.Optional(
      Type.Union([Type.Boolean(), RedactPIIOptionsSchema], {
        description:
          'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
        default: false,
      }),
    ),
    profile: Type.Optional(
      Type.Object(
        {
          name: Type.String({
            minLength: 1,
            maxLength: 128,
            description:
              'A name for the profile. Scrapes with the same name share browser state (cookies, localStorage, sessions).',
          }),
          saveChanges: Type.Optional(
            Type.Boolean({
              description:
                'When true, browser state is saved back to the profile when the interact session stops. Set to false to load existing data without writing. Only one saving session is allowed at a time.',
              default: true,
            }),
          ),
        },
        {
          description:
            'Enable persistent browser storage across scrape and interact sessions. Pass a profile when scraping to preserve cookies, localStorage, and session data. Sessions with the same profile name share browser state.',
        },
      ),
    ),
    threatProtection: Type.Optional(ThreatProtectionOverrideSchema),
    auditMetadata: Type.Optional(AuditMetadataSchema),
  },
  { ref: 'ScrapeOptions' },
)

export type ScrapeOptions = Static<typeof ScrapeOptionsSchema>

export const MonitorTargetSchema = Type.Union(
  [
    Type.Object({
      id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Optional stable ID for this target. Generated if omitted.',
        }),
      ),
      type: Type.Literal('scrape'),
      urls: Type.Array(Type.String({ format: 'uri' }), { minItems: 1 }),
      scrapeOptions: Type.Optional(ScrapeOptionsSchema),
    }),
    Type.Object({
      id: Type.Optional(
        Type.String({
          format: 'uuid',
          description: 'Optional stable ID for this target. Generated if omitted.',
        }),
      ),
      type: Type.Literal('crawl'),
      url: Type.String({ format: 'uri' }),
      crawlOptions: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'Crawl options such as `limit`, `maxDepth`, `includePaths`, and `excludePaths`.',
          },
        ),
      ),
      scrapeOptions: Type.Optional(ScrapeOptionsSchema),
    }),
    Type.Object(
      {
        id: Type.Optional(
          Type.String({
            format: 'uuid',
            description: 'Optional stable ID for this target. Generated if omitted.',
          }),
        ),
        type: Type.Literal('search'),
        queries: Type.Array(Type.String({ minLength: 1, maxLength: 256 }), {
          minItems: 1,
          maxItems: 12,
          description: 'Search queries to run on each check (1-12).',
        }),
        searchWindow: Type.Optional(
          Type.Union(
            [
              Type.Literal('5m'),
              Type.Literal('15m'),
              Type.Literal('1h'),
              Type.Literal('6h'),
              Type.Literal('24h'),
              Type.Literal('7d'),
            ],
            {
              description: 'Recency filter — only consider results published within this window.',
              default: '24h',
            },
          ),
        ),
        maxResults: Type.Optional(
          Type.Integer({
            minimum: 1,
            maximum: 50,
            description:
              'Total results to evaluate per check, merged and deduped across all queries (a combined cap, not per-query).',
            default: 10,
          }),
        ),
        includeDomains: Type.Optional(
          Type.Array(Type.String(), {
            maxItems: 50,
            description: 'Optional. Restrict results to these domains.',
          }),
        ),
        excludeDomains: Type.Optional(
          Type.Array(Type.String(), {
            maxItems: 50,
            description: 'Optional. Drop results from these domains.',
          }),
        ),
      },
      {
        description:
          "Runs web search queries on each check and alerts on new results that match the monitor's goal. Requires a non-empty top-level `goal` on the monitor unless `judgeEnabled` is `false`.",
      },
    ),
  ],
  { ref: 'MonitorTarget' },
)

export type MonitorTarget = Static<typeof MonitorTargetSchema>

export const MonitorCreateRequestSchema = Type.Object(
  {
    name: Type.String({ maxLength: 256 }),
    schedule: MonitorScheduleSchema,
    webhook: Type.Optional(MonitorWebhookSchema),
    notification: Type.Optional(MonitorNotificationSchema),
    targets: Type.Array(MonitorTargetSchema, { minItems: 1, maxItems: 50 }),
    retentionDays: Type.Optional(Type.Integer({ minimum: 1, maximum: 365, default: 30 })),
    goal: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2000,
          description:
            'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
        }),
        Type.Null(),
      ]),
    ),
    judgeEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
      }),
    ),
  },
  { ref: 'MonitorCreateRequest' },
)

export type MonitorCreateRequest = Static<typeof MonitorCreateRequestSchema>

export const MonitorUpdateRequestSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ maxLength: 256 })),
    schedule: Type.Optional(MonitorScheduleSchema),
    webhook: Type.Optional(MonitorWebhookSchema),
    notification: Type.Optional(MonitorNotificationSchema),
    targets: Type.Optional(Type.Array(MonitorTargetSchema, { minItems: 1, maxItems: 50 })),
    retentionDays: Type.Optional(Type.Integer({ minimum: 1, maximum: 365 })),
    goal: Type.Optional(
      Type.Union([
        Type.String({
          maxLength: 2000,
          description:
            'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
        }),
        Type.Null(),
      ]),
    ),
    judgeEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
      }),
    ),
    status: Type.Optional(Type.Union([Type.Literal('active'), Type.Literal('paused')])),
  },
  {
    ref: 'MonitorUpdateRequest',
    description: 'Partial monitor update payload. Include at least one field.',
  },
)

export type MonitorUpdateRequest = Static<typeof MonitorUpdateRequestSchema>

export const MonitorSummarySchema = Type.Object(
  {
    totalPages: Type.Optional(Type.Integer()),
    same: Type.Optional(Type.Integer()),
    changed: Type.Optional(Type.Integer()),
    new: Type.Optional(Type.Integer()),
    removed: Type.Optional(Type.Integer()),
    error: Type.Optional(Type.Integer()),
  },
  { ref: 'MonitorSummary' },
)

export type MonitorSummary = Static<typeof MonitorSummarySchema>

export const MonitorSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    name: Type.Optional(Type.String()),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('paused'), Type.Literal('deleted')]),
    ),
    schedule: Type.Optional(
      Type.Object({ cron: Type.Optional(Type.String()), timezone: Type.Optional(Type.String()) }),
    ),
    nextRunAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    lastRunAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    currentCheckId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    targets: Type.Optional(Type.Array(MonitorTargetSchema)),
    webhook: Type.Optional(MonitorWebhookSchema),
    notification: Type.Optional(MonitorNotificationSchema),
    retentionDays: Type.Optional(Type.Integer()),
    estimatedCreditsPerMonth: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Upper-bound monthly credit estimate. When judging is enabled, actual usage may be lower because judge credits are only charged for changed pages that are judged.',
        }),
        Type.Null(),
      ]),
    ),
    lastCheckSummary: Type.Optional(MonitorSummarySchema),
    goal: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    judgeEnabled: Type.Optional(Type.Boolean()),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'Monitor' },
)

export type Monitor = Static<typeof MonitorSchema>

export const MonitorCheckSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    monitorId: Type.Optional(Type.String({ format: 'uuid' })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('queued'),
        Type.Literal('running'),
        Type.Literal('completed'),
        Type.Literal('failed'),
        Type.Literal('partial'),
        Type.Literal('skipped_overlap'),
        Type.Literal('skipped_no_credits'),
      ]),
    ),
    trigger: Type.Optional(Type.Union([Type.Literal('scheduled'), Type.Literal('manual')])),
    scheduledFor: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    startedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    finishedAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
    estimatedCredits: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Upper-bound credits reserved for this check before Firecrawl knows how many pages changed and require judging.',
        }),
        Type.Null(),
      ]),
    ),
    reservedCredits: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    actualCredits: Type.Optional(
      Type.Union([
        Type.Integer({
          description:
            'Final credits charged for this check after scrapes, crawls, and any changed-page judge calls complete.',
        }),
        Type.Null(),
      ]),
    ),
    billingStatus: Type.Optional(Type.String()),
    summary: Type.Optional(MonitorSummarySchema),
    targetResults: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
    notificationStatus: Type.Optional(Type.Union([Type.Object({}), Type.Null()])),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'MonitorCheck' },
)

export type MonitorCheck = Static<typeof MonitorCheckSchema>

export const MonitorPageJudgmentSchema = Type.Union([
  Type.Object(
    {
      meaningful: Type.Optional(
        Type.Boolean({
          description: 'Whether the changed page is meaningful for the monitor goal.',
        }),
      ),
      confidence: Type.Optional(
        Type.Union([Type.Literal('high'), Type.Literal('medium'), Type.Literal('low')]),
      ),
      reason: Type.Optional(Type.String()),
      meaningfulChanges: Type.Optional(
        Type.Array(
          Type.Object({
            type: Type.Optional(
              Type.Union([Type.Literal('added'), Type.Literal('removed'), Type.Literal('changed')]),
            ),
            before: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            after: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            reason: Type.Optional(Type.String()),
          }),
          { description: 'Goal-relevant changes selected by the judge from the page diff.' },
        ),
      ),
    },
    { ref: 'MonitorPageJudgment' },
  ),
  Type.Null(),
])

export type MonitorPageJudgment = Static<typeof MonitorPageJudgmentSchema>

export const MonitorCheckPageSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ format: 'uuid' })),
    targetId: Type.Optional(Type.String()),
    url: Type.Optional(Type.String({ format: 'uri' })),
    status: Type.Optional(
      Type.Union([
        Type.Literal('same'),
        Type.Literal('new'),
        Type.Literal('changed'),
        Type.Literal('removed'),
        Type.Literal('error'),
      ]),
    ),
    previousScrapeId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    currentScrapeId: Type.Optional(Type.Union([Type.String({ format: 'uuid' }), Type.Null()])),
    statusCode: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    error: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    metadata: Type.Optional(
      Type.Union([
        Type.Object(
          {},
          {
            description:
              'Extra per-page metadata. For search monitors this includes `searchStatus`, the finer-grained search disposition behind the top-level `status`: `alert` (maps to `new`), `already_seen`, `watching`, `ignored` (all map to `same`), or `skipped` (maps to `error`).',
          },
        ),
        Type.Null(),
      ]),
    ),
    judgment: Type.Optional(MonitorPageJudgmentSchema),
    diff: Type.Optional(
      Type.Union([
        Type.Object(
          {
            text: Type.Optional(
              Type.String({
                description:
                  'Unified markdown diff. Present on markdown-only and mixed-mode monitors.',
              }),
            ),
            json: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    'For markdown-only monitors, a parseDiff AST `{ files: [...] }`. For JSON-extraction (and mixed-mode) monitors, a per-field `{ previous, current }` map keyed by the JSON path into the extraction (e.g. `plans[0].price`).',
                },
              ),
            ),
          },
          {
            description:
              "Inline diff artifact when the page changed. The shape depends on what the monitor's scrapeOptions.formats asked for. Markdown-only monitors populate both `text` (unified diff) and `json` (parseDiff AST). JSON-extraction monitors populate `json` as a per-field `{previous, current}` map keyed by JSON path. Mixed-mode monitors (`changeTracking` with both `json` and `git-diff` modes) populate both `text` (markdown sidecar) and `json` (per-field diff).",
          },
        ),
        Type.Null(),
      ]),
    ),
    snapshot: Type.Optional(
      Type.Union([
        Type.Object(
          {
            json: Type.Optional(
              Type.Object(
                {},
                {
                  description:
                    "The full structured JSON extracted on this run, matching the schema/prompt declared on the target's `changeTracking` format.",
                },
              ),
            ),
          },
          {
            description:
              'Snapshot of the current JSON extraction at this run. Present on JSON-extraction and mixed-mode monitors; absent for markdown-only monitors.',
          },
        ),
        Type.Null(),
      ]),
    ),
    createdAt: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'MonitorCheckPage' },
)

export type MonitorCheckPage = Static<typeof MonitorCheckPageSchema>

export const MonitorResponseSchema = Type.Object(
  { success: Type.Optional(Type.Boolean()), data: Type.Optional(MonitorSchema) },
  { ref: 'MonitorResponse' },
)

export type MonitorResponse = Static<typeof MonitorResponseSchema>

export const MonitorListResponseSchema = Type.Object(
  { success: Type.Optional(Type.Boolean()), data: Type.Optional(Type.Array(MonitorSchema)) },
  { ref: 'MonitorListResponse' },
)

export type MonitorListResponse = Static<typeof MonitorListResponseSchema>

export const MonitorRunResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String({ format: 'uuid' })),
    data: Type.Optional(MonitorCheckSchema),
  },
  { ref: 'MonitorRunResponse' },
)

export type MonitorRunResponse = Static<typeof MonitorRunResponseSchema>

export const MonitorCheckListResponseSchema = Type.Object(
  { success: Type.Optional(Type.Boolean()), data: Type.Optional(Type.Array(MonitorCheckSchema)) },
  { ref: 'MonitorCheckListResponse' },
)

export type MonitorCheckListResponse = Static<typeof MonitorCheckListResponseSchema>

export const MonitorCheckDetailResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    next: Type.Optional(
      Type.Union([
        Type.String({
          description: 'URL to fetch the next page of monitor check page results, if any.',
        }),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Intersect([
        MonitorCheckSchema,
        Type.Object({
          pages: Type.Optional(Type.Array(MonitorCheckPageSchema)),
          next: Type.Optional(
            Type.Union([
              Type.String({
                description: 'URL to fetch the next page of monitor check page results, if any.',
              }),
              Type.Null(),
            ]),
          ),
        }),
      ]),
    ),
  },
  { ref: 'MonitorCheckDetailResponse' },
)

export type MonitorCheckDetailResponse = Static<typeof MonitorCheckDetailResponseSchema>

export const ParseFormatsSchema = Type.Array(
  Type.Union([
    Type.Object({ type: Type.Literal('markdown') }),
    Type.Object({ type: Type.Literal('summary') }),
    Type.Object({ type: Type.Literal('html') }),
    Type.Object({ type: Type.Literal('rawHtml') }),
    Type.Object({ type: Type.Literal('links') }),
    Type.Object({ type: Type.Literal('images') }),
    Type.Object({
      type: Type.Literal('json'),
      schema: Type.Optional(
        Type.Object(
          {},
          {
            description:
              'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
          },
        ),
      ),
      prompt: Type.Optional(Type.String({ description: 'The prompt to use for the JSON output' })),
    }),
  ]),
  {
    ref: 'ParseFormats',
    description:
      'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
  },
)

export type ParseFormats = Static<typeof ParseFormatsSchema>

export const ParseOptionsSchema = Type.Object(
  {
    formats: Type.Optional(ParseFormatsSchema),
    onlyMainContent: Type.Optional(
      Type.Boolean({
        description:
          'Only return the main content of the page excluding headers, navs, footers, etc.',
        default: true,
      }),
    ),
    includeTags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags to include in the output.' }),
    ),
    excludeTags: Type.Optional(
      Type.Array(Type.String(), { description: 'Tags to exclude from the output.' }),
    ),
    headers: Type.Optional(
      Type.Object(
        {},
        { description: 'Headers to send when additional network requests are required.' },
      ),
    ),
    timeout: Type.Optional(
      Type.Integer({
        maximum: 300000,
        description:
          'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
        default: 30000,
      }),
    ),
    parsers: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              type: Type.Literal('pdf'),
              mode: Type.Optional(
                Type.Union([Type.Literal('fast'), Type.Literal('auto'), Type.Literal('ocr')], {
                  description:
                    'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
                  default: 'auto',
                }),
              ),
              maxPages: Type.Optional(
                Type.Integer({
                  minimum: 1,
                  maximum: 10000,
                  description: 'Maximum number of pages to parse from the PDF.',
                }),
              ),
              pages: Type.Optional(
                Type.Boolean({
                  description:
                    'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                  default: false,
                }),
              ),
              blocks: Type.Optional(
                Type.Boolean({
                  description:
                    'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                  default: false,
                }),
              ),
              pageMarkers: Type.Optional(
                Type.Boolean({
                  description:
                    'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                  default: false,
                }),
              ),
            },
            { additionalProperties: false },
          ),
        ]),
        {
          description: 'Controls file parser behavior when relevant (for example PDF parser mode).',
        },
      ),
    ),
    skipTlsVerification: Type.Optional(
      Type.Boolean({
        description: 'Skip TLS certificate verification when making requests.',
        default: true,
      }),
    ),
    removeBase64Images: Type.Optional(
      Type.Boolean({
        description: 'Remove base64-encoded images from output and keep alt text placeholders.',
        default: true,
      }),
    ),
    blockAds: Type.Optional(
      Type.Boolean({ description: 'Enable ad and cookie popup blocking.', default: true }),
    ),
    checkPromptInjection: Type.Optional(
      Type.Boolean({
        description:
          'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
        default: false,
      }),
    ),
    redactPII: Type.Optional(
      Type.Union([Type.Boolean(), RedactPIIOptionsSchema], {
        description:
          'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
        default: false,
      }),
    ),
    proxy: Type.Optional(
      Type.Union([Type.Literal('basic'), Type.Literal('auto')], {
        description: 'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
      }),
    ),
    origin: Type.Optional(
      Type.String({ description: 'Origin identifier for analytics and logging.', default: 'api' }),
    ),
    integration: Type.Optional(
      Type.Union([Type.String({ description: 'Optional integration identifier.' }), Type.Null()]),
    ),
    auditMetadata: Type.Optional(AuditMetadataSchema),
    zeroDataRetention: Type.Optional(
      Type.Boolean({
        description:
          'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
        default: false,
      }),
    ),
  },
  {
    ref: 'ParseOptions',
    description: 'Optional parse options sent as JSON in the multipart `options` field.',
  },
)

export type ParseOptions = Static<typeof ParseOptionsSchema>

export const DiscoveredToolSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          "The tool's identifier, formatted as `provider/capability`. Omitted when `toolDetail` is `compact`.",
      }),
    ),
    provider: Type.String({ description: 'The catalogued provider.' }),
    capability: Type.String({ description: 'The provider-relative capability.' }),
    name: Type.Optional(
      Type.String({
        description: 'Human-readable name of the tool. Omitted when `toolDetail` is `compact`.',
      }),
    ),
    description: Type.String({ description: 'Human-readable description of what the tool does.' }),
    creditsCost: Type.Optional(
      Type.Integer({
        minimum: 0,
        description:
          'Credits charged per execution of this tool. Omitted when `toolDetail` is `compact`.',
      }),
    ),
    perRecord: Type.Optional(
      Type.Boolean({
        description:
          'Whether `creditsCost` is charged per record returned rather than per call. Omitted when `toolDetail` is `compact`.',
      }),
    ),
    options: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(Type.String({ description: 'The option name.' })),
          type: Type.Optional(Type.String({ description: "The option's data type." })),
        }),
        {
          description:
            "The capability's accepted options. Present only when `toolDetail` is `full`.",
        },
      ),
    ),
    response: Type.Optional(
      Type.Object(
        {
          about: Type.Optional(
            Type.String({ description: 'Human-readable description of the response payload.' }),
          ),
          key: Type.Optional(
            Type.String({
              description: 'The key under which the primary payload is returned, when applicable.',
            }),
          ),
          fields: Type.Optional(
            Type.Array(Type.Any(), { description: "The response's documented fields." }),
          ),
        },
        {
          description:
            "Description of the shape of a successful response's `data`. Present only when `toolDetail` is `full`.",
        },
      ),
    ),
    matchedBy: Type.Optional(
      Type.Array(Type.Union([Type.Literal('semantic'), Type.Literal('domain')]), {
        description: 'Why this tool was surfaced. Omitted when `toolDetail` is `compact`.',
      }),
    ),
    matchedUrls: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'URLs whose domain matched this tool, when matched by domain. Omitted when `toolDetail` is `compact`.',
      }),
    ),
  },
  {
    ref: 'DiscoveredTool',
    description:
      'A catalogued provider tool discovered via Alexandria, semantic search, or domain matching. The `toolDetail` request parameter sets which fields appear: `compact` returns only `provider`, `capability`, and `description`; `summary` adds the other fields except `options` and `response`; `full` also adds `options`, `response`, and `examples`.',
  },
)

export type DiscoveredTool = Static<typeof DiscoveredToolSchema>

export const ScrapeResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    data: Type.Optional(
      Type.Object({
        markdown: Type.Optional(Type.String()),
        pages: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                pageNumber: Type.Optional(
                  Type.Integer({ description: '1-based physical PDF page number.' }),
                ),
                markdown: Type.Optional(Type.String()),
              }),
              {
                description:
                  'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
              },
            ),
            Type.Null(),
          ]),
        ),
        blocks: Type.Optional(
          Type.Union([
            Type.Array(
              Type.Object({
                pageNumber: Type.Optional(
                  Type.Integer({ description: '1-based physical PDF page number.' }),
                ),
                width: Type.Optional(
                  Type.Union([
                    Type.Number({
                      description:
                        'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                    }),
                    Type.Null(),
                  ]),
                ),
                height: Type.Optional(
                  Type.Union([
                    Type.Number({
                      description: 'Page render height in px. Null for pages that never rendered.',
                    }),
                    Type.Null(),
                  ]),
                ),
                status: Type.Optional(
                  Type.String({ description: 'Page-level rollup: ok | partial | failed.' }),
                ),
                items: Type.Optional(
                  Type.Array(
                    Type.Object({
                      id: Type.Optional(
                        Type.String({
                          description:
                            'Stable within a response: p<page>.b<index in reading order>.',
                        }),
                      ),
                      type: Type.Optional(
                        Type.String({
                          description:
                            'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                        }),
                      ),
                      label: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'Raw layout-model label, passthrough for forward compatibility.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      bbox: Type.Optional(
                        Type.Union([
                          Type.Array(Type.Number(), {
                            minItems: 4,
                            maxItems: 4,
                            description:
                              '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      content: Type.Optional(
                        Type.String({
                          description:
                            'Markdown fragment this block contributed to the document markdown.',
                        }),
                      ),
                      markdownSpan: Type.Optional(
                        Type.Union([
                          Type.Array(Type.Integer(), {
                            minItems: 2,
                            maxItems: 2,
                            description:
                              "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                          }),
                          Type.Null(),
                        ]),
                      ),
                      readingOrder: Type.Optional(Type.Integer()),
                      source: Type.Optional(
                        Type.Union([
                          Type.String({
                            description:
                              'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                          }),
                          Type.Null(),
                        ]),
                      ),
                      confidence: Type.Optional(
                        Type.Object({
                          layout: Type.Optional(
                            Type.Union([
                              Type.Number({
                                description:
                                  'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                          ocr: Type.Optional(
                            Type.Union([
                              Type.Number({
                                description:
                                  'Text confidence when the source path provides one; null otherwise.',
                              }),
                              Type.Null(),
                            ]),
                          ),
                        }),
                      ),
                    }),
                  ),
                ),
              }),
              {
                description:
                  'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
              },
            ),
            Type.Null(),
          ]),
        ),
        summary: Type.Optional(
          Type.Union([
            Type.String({ description: 'Summary of the page if `summary` is in `formats`' }),
            Type.Null(),
          ]),
        ),
        html: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Cleaned HTML of the page if `html` is in `formats`. Removes `<script>`, `<style>`, `<noscript>`, `<meta>`, and `<head>` tags; converts relative URLs to absolute; resolves responsive image `srcset` to the largest version. Respects `onlyMainContent`, `includeTags`, and `excludeTags` filters.',
            }),
            Type.Null(),
          ]),
        ),
        rawHtml: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The exact, unmodified HTML as received from the page if `rawHtml` is in `formats`. No cleaning or filtering is applied.',
            }),
            Type.Null(),
          ]),
        ),
        rawBase64: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
            }),
            Type.Null(),
          ]),
        ),
        screenshot: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Screenshot of the page if `screenshot` is in `formats`. Screenshots expire after 24 hours and can no longer be downloaded.',
            }),
            Type.Null(),
          ]),
        ),
        audio: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
            }),
            Type.Null(),
          ]),
        ),
        video: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
            }),
            Type.Null(),
          ]),
        ),
        answer: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Natural-language answer to the question supplied via the `question` format. Only present if a `question` format object was included in `formats`.',
            }),
            Type.Null(),
          ]),
        ),
        highlights: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Relevant source text selected by the `highlights` format. Only present if a `highlights` format object was included in `formats`.',
            }),
            Type.Null(),
          ]),
        ),
        links: Type.Optional(
          Type.Array(Type.String(), {
            description: 'List of links on the page if `links` is in `formats`',
          }),
        ),
        attributes: Type.Optional(
          Type.Array(
            Type.Object({
              selector: Type.Optional(Type.String()),
              attribute: Type.Optional(Type.String()),
              values: Type.Optional(Type.Array(Type.String())),
            }),
            {
              description:
                'Attribute values extracted by the `attributes` format. Only present if an `attributes` format object was included in `formats`.',
            },
          ),
        ),
        actions: Type.Optional(
          Type.Union([
            Type.Object(
              {
                screenshots: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Screenshot URLs, in the same order as the screenshot actions provided.',
                  }),
                ),
                scrapes: Type.Optional(
                  Type.Array(
                    Type.Object({
                      url: Type.Optional(Type.String()),
                      html: Type.Optional(Type.String()),
                    }),
                    {
                      description:
                        'Scrape contents, in the same order as the scrape actions provided.',
                    },
                  ),
                ),
                javascriptReturns: Type.Optional(
                  Type.Array(
                    Type.Object({
                      type: Type.Optional(Type.String()),
                      value: Type.Optional(Type.Any()),
                    }),
                    {
                      description:
                        'JavaScript return values, in the same order as the executeJavascript actions provided.',
                    },
                  ),
                ),
                pdfs: Type.Optional(
                  Type.Array(Type.String(), {
                    description: 'PDFs generated, in the same order as the pdf actions provided.',
                  }),
                ),
              },
              {
                description:
                  'Results of the actions specified in the `actions` parameter. Only present if the `actions` parameter was provided in the request',
              },
            ),
            Type.Null(),
          ]),
        ),
        metadata: Type.Optional(
          Type.Object({
            title: Type.Optional(
              Type.Union([Type.String(), Type.Array(Type.String())], {
                description: 'Title extracted from the page, can be a string or array of strings',
              }),
            ),
            description: Type.Optional(
              Type.Union([Type.String(), Type.Array(Type.String())], {
                description:
                  'Description extracted from the page, can be a string or array of strings',
              }),
            ),
            language: Type.Optional(
              Type.Union([
                Type.Union([Type.String(), Type.Array(Type.String())], {
                  description:
                    'Language extracted from the page, can be a string or array of strings',
                }),
                Type.Null(),
              ]),
            ),
            sourceURL: Type.Optional(
              Type.String({
                format: 'uri',
                description:
                  "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
              }),
            ),
            url: Type.Optional(
              Type.String({
                format: 'uri',
                description: 'The final URL of the page after all redirects have been followed.',
              }),
            ),
            keywords: Type.Optional(
              Type.Union([Type.String(), Type.Array(Type.String())], {
                description:
                  'Keywords extracted from the page, can be a string or array of strings',
              }),
            ),
            ogLocaleAlternate: Type.Optional(
              Type.Array(Type.String(), { description: 'Alternative locales for the page' }),
            ),
            '<any other metadata> ': Type.Optional(
              Type.Union([Type.String(), Type.Array(Type.String())], {
                description:
                  'Other metadata extracted from HTML, can be a string or array of strings',
              }),
            ),
            statusCode: Type.Optional(Type.Integer({ description: 'The status code of the page' })),
            numPages: Type.Optional(
              Type.Integer({
                description:
                  'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
              }),
            ),
            totalPages: Type.Optional(
              Type.Integer({
                description:
                  "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
              }),
            ),
            contentType: Type.Optional(
              Type.String({
                description:
                  'The content type (MIME type) of the page, e.g. text/html, application/pdf',
              }),
            ),
            error: Type.Optional(
              Type.Union([
                Type.String({ description: 'The error message of the page' }),
                Type.Null(),
              ]),
            ),
            concurrencyLimited: Type.Optional(
              Type.Boolean({
                description: 'Whether this scrape was throttled due to team concurrency limits',
              }),
            ),
            concurrencyQueueDurationMs: Type.Optional(
              Type.Number({
                description:
                  'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
              }),
            ),
            provider: Type.Optional(
              Type.Object(
                {
                  id: Type.Optional(
                    Type.String({ description: 'The provider that returned the data.' }),
                  ),
                  creditsCost: Type.Optional(
                    Type.Integer({ description: 'What that access cost, in credits.' }),
                  ),
                  steps: Type.Optional(
                    Type.Array(
                      Type.Object({
                        provider: Type.Optional(Type.String()),
                        status: Type.Optional(
                          Type.Union([
                            Type.Literal('matched'),
                            Type.Literal('not_found'),
                            Type.Literal('error'),
                          ]),
                        ),
                        creditsCost: Type.Optional(Type.Integer()),
                      }),
                      { description: 'Each provider tried, in order.' },
                    ),
                  ),
                },
                { description: 'Set when a third-party data provider served the URL.' },
              ),
            ),
          }),
        ),
        warning: Type.Optional(
          Type.Union([
            Type.String({
              description:
                'Can be displayed when using LLM Extraction. Warning message will let you know any issues with the extraction.',
            }),
            Type.Null(),
          ]),
        ),
        changeTracking: Type.Optional(
          Type.Union([
            Type.Object(
              {
                previousScrapeAt: Type.Optional(
                  Type.Union([
                    Type.String({
                      format: 'date-time',
                      description:
                        'The timestamp of the previous scrape that the current page is being compared against. Null if no previous scrape exists.',
                    }),
                    Type.Null(),
                  ]),
                ),
                changeStatus: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('new'),
                      Type.Literal('same'),
                      Type.Literal('changed'),
                      Type.Literal('removed'),
                    ],
                    {
                      description:
                        "The result of the comparison between the two page versions. 'new' means this page did not exist before, 'same' means content has not changed, 'changed' means content has changed, 'removed' means the page was removed.",
                    },
                  ),
                ),
                visibility: Type.Optional(
                  Type.Union([Type.Literal('visible'), Type.Literal('hidden')], {
                    description:
                      "The visibility of the current page/URL. 'visible' means the URL was discovered through an organic route (links or sitemap), 'hidden' means the URL was discovered through memory from previous crawls.",
                  }),
                ),
                diff: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        "Git-style diff of changes when using 'git-diff' mode. Only present when the mode is set to 'git-diff'.",
                    }),
                    Type.Null(),
                  ]),
                ),
                json: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      {
                        description:
                          "JSON comparison results when using 'json' mode. Only present when the mode is set to 'json'. This will emit a list of all the keys and their values from the `previous` and `current` scrapes based on the type defined in the `schema`. Example [here](/features/change-tracking)",
                      },
                    ),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Change tracking information if `changeTracking` is in `formats`. Only present when the `changeTracking` format is requested.',
              },
            ),
            Type.Null(),
          ]),
        ),
        branding: Type.Optional(
          Type.Union([
            Type.Object(
              {
                colorScheme: Type.Optional(
                  Type.Union([Type.Literal('light'), Type.Literal('dark')], {
                    description: 'The detected color scheme of the page.',
                  }),
                ),
                logo: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'URL of the primary logo.' }),
                    Type.Null(),
                  ]),
                ),
                colors: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        primary: Type.Optional(
                          Type.String({ description: 'Primary brand color (hex).' }),
                        ),
                        secondary: Type.Optional(
                          Type.String({ description: 'Secondary brand color (hex).' }),
                        ),
                        accent: Type.Optional(Type.String({ description: 'Accent color (hex).' })),
                        background: Type.Optional(
                          Type.String({ description: 'Background color (hex).' }),
                        ),
                        textPrimary: Type.Optional(
                          Type.String({ description: 'Primary text color (hex).' }),
                        ),
                        textSecondary: Type.Optional(
                          Type.String({ description: 'Secondary text color (hex).' }),
                        ),
                        link: Type.Optional(Type.String({ description: 'Link color (hex).' })),
                        success: Type.Optional(
                          Type.String({ description: 'Success/positive color (hex).' }),
                        ),
                        warning: Type.Optional(
                          Type.String({ description: 'Warning color (hex).' }),
                        ),
                        error: Type.Optional(
                          Type.String({ description: 'Error/danger color (hex).' }),
                        ),
                      },
                      { description: 'Brand colors extracted from the page.' },
                    ),
                    Type.Null(),
                  ]),
                ),
                fonts: Type.Optional(
                  Type.Union([
                    Type.Array(
                      Type.Object({
                        family: Type.Optional(Type.String({ description: 'Font family name.' })),
                      }),
                      { description: 'Array of font families used on the page.' },
                    ),
                    Type.Null(),
                  ]),
                ),
                typography: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        fontFamilies: Type.Optional(
                          Type.Object(
                            {
                              primary: Type.Optional(
                                Type.String({ description: 'Primary font family.' }),
                              ),
                              heading: Type.Optional(
                                Type.String({ description: 'Heading font family.' }),
                              ),
                              code: Type.Optional(
                                Type.String({ description: 'Code/monospace font family.' }),
                              ),
                            },
                            { description: 'Font families by role.' },
                          ),
                        ),
                        fontSizes: Type.Optional(
                          Type.Object(
                            {
                              h1: Type.Optional(Type.String()),
                              h2: Type.Optional(Type.String()),
                              h3: Type.Optional(Type.String()),
                              body: Type.Optional(Type.String()),
                            },
                            { description: 'Font sizes for different text levels.' },
                          ),
                        ),
                        fontWeights: Type.Optional(
                          Type.Object(
                            {
                              light: Type.Optional(Type.Integer()),
                              regular: Type.Optional(Type.Integer()),
                              medium: Type.Optional(Type.Integer()),
                              bold: Type.Optional(Type.Integer()),
                            },
                            { description: 'Font weight definitions.' },
                          ),
                        ),
                        lineHeights: Type.Optional(
                          Type.Object(
                            {
                              heading: Type.Optional(Type.String()),
                              body: Type.Optional(Type.String()),
                            },
                            { description: 'Line height values for different text types.' },
                          ),
                        ),
                      },
                      { description: 'Detailed typography information.' },
                    ),
                    Type.Null(),
                  ]),
                ),
                spacing: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        baseUnit: Type.Optional(
                          Type.Integer({ description: 'Base spacing unit in pixels.' }),
                        ),
                        borderRadius: Type.Optional(
                          Type.String({ description: 'Default border radius.' }),
                        ),
                        padding: Type.Optional(Type.Object({}, { description: 'Padding values.' })),
                        margins: Type.Optional(Type.Object({}, { description: 'Margin values.' })),
                      },
                      { description: 'Spacing and layout information.' },
                    ),
                    Type.Null(),
                  ]),
                ),
                components: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        buttonPrimary: Type.Optional(
                          Type.Object(
                            {
                              background: Type.Optional(Type.String()),
                              textColor: Type.Optional(Type.String()),
                              borderRadius: Type.Optional(Type.String()),
                            },
                            { description: 'Primary button styles.' },
                          ),
                        ),
                        buttonSecondary: Type.Optional(
                          Type.Object(
                            {
                              background: Type.Optional(Type.String()),
                              textColor: Type.Optional(Type.String()),
                              borderColor: Type.Optional(Type.String()),
                              borderRadius: Type.Optional(Type.String()),
                            },
                            { description: 'Secondary button styles.' },
                          ),
                        ),
                        input: Type.Optional(
                          Type.Object({}, { description: 'Input field styles.' }),
                        ),
                      },
                      { description: 'UI component styles.' },
                    ),
                    Type.Null(),
                  ]),
                ),
                icons: Type.Optional(
                  Type.Union([
                    Type.Object({}, { description: 'Icon style information.' }),
                    Type.Null(),
                  ]),
                ),
                images: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        logo: Type.Optional(Type.String({ description: 'Logo image URL.' })),
                        favicon: Type.Optional(Type.String({ description: 'Favicon URL.' })),
                        ogImage: Type.Optional(
                          Type.String({ description: 'Open Graph image URL.' }),
                        ),
                      },
                      { description: 'Brand images.' },
                    ),
                    Type.Null(),
                  ]),
                ),
                animations: Type.Optional(
                  Type.Union([
                    Type.Object({}, { description: 'Animation and transition settings.' }),
                    Type.Null(),
                  ]),
                ),
                layout: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      { description: 'Layout configuration (grid, header/footer heights).' },
                    ),
                    Type.Null(),
                  ]),
                ),
                personality: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {},
                      { description: 'Brand personality traits (tone, energy, target audience).' },
                    ),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Branding information extracted from the page if `branding` is in `formats`. Includes colors, fonts, typography, spacing, components, and more.',
              },
            ),
            Type.Null(),
          ]),
        ),
        product: Type.Optional(
          Type.Union([
            Type.Object(
              {
                title: Type.String({ description: 'The product title.' }),
                brand: Type.Optional(
                  Type.String({ description: 'The product brand or manufacturer.' }),
                ),
                category: Type.Optional(
                  Type.String({
                    description:
                      "The product category, optionally as a breadcrumb path (e.g. 'Electronics > Audio > Headphones').",
                  }),
                ),
                url: Type.String({ description: 'The canonical URL of the product page.' }),
                description: Type.Optional(
                  Type.String({ description: 'The product description.' }),
                ),
                variants: Type.Array(
                  Type.Object({
                    id: Type.Optional(Type.String({ description: 'The variant identifier.' })),
                    sku: Type.Optional(Type.String({ description: 'The variant SKU.' })),
                    title: Type.Optional(Type.String({ description: 'The variant title.' })),
                    values: Type.Optional(
                      Type.Record(Type.String(), Type.String(), {
                        description: 'The variant option values (e.g. { "color": "Black" }).',
                      }),
                    ),
                    price: Type.Optional(
                      Type.Object(
                        {
                          amount: Type.Number({ description: 'The numeric price amount.' }),
                          currency: Type.Optional(
                            Type.String({
                              description: "The ISO 4217 currency code (e.g. 'USD').",
                            }),
                          ),
                          formatted: Type.Optional(
                            Type.String({
                              description: "The price formatted for display (e.g. '$199.99').",
                            }),
                          ),
                        },
                        { description: 'The current price of the variant.' },
                      ),
                    ),
                    sale: Type.Optional(
                      Type.Object(
                        {
                          originalPrice: Type.Object(
                            {
                              amount: Type.Number({ description: 'The numeric price amount.' }),
                              currency: Type.Optional(
                                Type.String({
                                  description: "The ISO 4217 currency code (e.g. 'USD').",
                                }),
                              ),
                              formatted: Type.Optional(
                                Type.String({
                                  description: "The price formatted for display (e.g. '$249.99').",
                                }),
                              ),
                            },
                            { description: 'The original (pre-discount) price of the variant.' },
                          ),
                        },
                        {
                          description:
                            'Sale/discount information for the variant, present when the variant is discounted.',
                        },
                      ),
                    ),
                    availability: Type.Object(
                      {
                        inStock: Type.Union([
                          Type.Boolean({
                            description:
                              'true when the page says the variant is in stock, false when it says it is out of stock, and null when the page does not state stock.',
                          }),
                          Type.Null(),
                        ]),
                        text: Type.Optional(
                          Type.String({
                            description: "Human-readable availability text (e.g. 'In Stock').",
                          }),
                        ),
                      },
                      {
                        description:
                          'The availability of the variant. Always present on a variant.',
                      },
                    ),
                    images: Type.Optional(
                      Type.Array(
                        Type.Object({
                          url: Type.String({ description: 'Image URL.' }),
                          alt: Type.Optional(
                            Type.String({ description: 'Alternative text for the image.' }),
                          ),
                        }),
                        { description: 'Variant images.' },
                      ),
                    ),
                  }),
                  { description: 'Product variants (e.g. different colors or sizes).' },
                ),
              },
              {
                description:
                  'Product information extracted from the page if `product` is in `formats`. Includes title, brand, category, description, and variants. Pricing, availability, and images live on each variant.',
              },
            ),
            Type.Null(),
          ]),
        ),
        menu: Type.Optional(
          Type.Union([
            Type.Object(
              {
                isMenu: Type.Boolean({ description: 'Whether the page was identified as a menu.' }),
                confidence: Type.Optional(
                  Type.Number({
                    description: 'A confidence score between 0 and 1 for the menu extraction.',
                  }),
                ),
                merchant: Type.Optional(
                  Type.Object(
                    {
                      name: Type.String({ description: 'The merchant name.' }),
                      type: Type.Optional(
                        Type.String({ description: "The merchant type (e.g. 'restaurant')." }),
                      ),
                    },
                    { description: 'The merchant the menu belongs to.' },
                  ),
                ),
                currency: Type.Optional(
                  Type.String({
                    description:
                      "The ISO 4217 currency code for the menu (e.g. 'USD'), reported only when the page sources it.",
                  }),
                ),
                sections: Type.Array(
                  Type.Object({
                    id: Type.Optional(Type.String({ description: 'The section identifier.' })),
                    name: Type.String({ description: 'The section name.' }),
                    description: Type.Optional(
                      Type.Union([
                        Type.String({ description: 'The section description.' }),
                        Type.Null(),
                      ]),
                    ),
                    items: Type.Array(
                      Type.Object({
                        id: Type.Optional(Type.String({ description: 'The item identifier.' })),
                        name: Type.String({ description: 'The item name.' }),
                        description: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'The item description.' }),
                            Type.Null(),
                          ]),
                        ),
                        images: Type.Optional(
                          Type.Array(
                            Type.Object({
                              url: Type.String({ description: 'Image URL.' }),
                              alt: Type.Optional(
                                Type.Union([
                                  Type.String({ description: 'Alternative text for the image.' }),
                                  Type.Null(),
                                ]),
                              ),
                            }),
                            { description: 'Item images.' },
                          ),
                        ),
                        price: Type.Optional(
                          Type.Object(
                            {
                              amount: Type.Number({ description: 'The numeric price amount.' }),
                              currency: Type.Optional(
                                Type.String({
                                  description: "The ISO 4217 currency code (e.g. 'USD').",
                                }),
                              ),
                              formatted: Type.Optional(
                                Type.String({
                                  description: "The price formatted for display (e.g. '$7.99').",
                                }),
                              ),
                            },
                            { description: 'The price of the item.' },
                          ),
                        ),
                        availability: Type.Optional(
                          Type.Object(
                            {
                              inStock: Type.Boolean({
                                description: 'Whether the item is available.',
                              }),
                              text: Type.Optional(
                                Type.Union([
                                  Type.String({ description: 'Human-readable availability text.' }),
                                  Type.Null(),
                                ]),
                              ),
                            },
                            { description: 'The availability of the item.' },
                          ),
                        ),
                        dietary: Type.Optional(
                          Type.Array(Type.String(), {
                            description: "Dietary tags for the item (e.g. ['vegetarian']).",
                          }),
                        ),
                        calories: Type.Optional(
                          Type.Union([
                            Type.Number({ description: "The item's calorie count." }),
                            Type.Null(),
                          ]),
                        ),
                        optionGroups: Type.Optional(
                          Type.Array(Type.Object({}), {
                            description: 'Option/modifier groups for the item.',
                          }),
                        ),
                        identifiers: Type.Optional(
                          Type.Object(
                            {
                              merchantItemId: Type.Optional(
                                Type.String({ description: "The merchant's own item ID." }),
                              ),
                            },
                            { description: 'Merchant-specific identifiers for the item.' },
                          ),
                        ),
                        url: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'The canonical URL of the item.' }),
                            Type.Null(),
                          ]),
                        ),
                        sourceUrl: Type.Optional(
                          Type.Union([
                            Type.String({ description: 'The URL the item was extracted from.' }),
                            Type.Null(),
                          ]),
                        ),
                      }),
                      { description: 'The items in the section.' },
                    ),
                  }),
                  { description: "Menu sections (e.g. 'Appetizers', 'Entrees')." },
                ),
                sourceUrl: Type.Optional(
                  Type.Union([
                    Type.String({ description: 'The URL the menu was extracted from.' }),
                    Type.Null(),
                  ]),
                ),
              },
              {
                description:
                  'Menu information extracted from the page if `menu` is in `formats`. Includes the merchant, currency, and a list of sections, where each section carries items with description, images, price, availability, dietary tags, calories, and option groups.',
              },
            ),
            Type.Null(),
          ]),
        ),
        tools: Type.Optional(
          Type.Union([
            Type.Array(DiscoveredToolSchema, {
              description:
                "Tool contracts matched to the scraped page's domain. Present only when `domainTools` is `true` on the request. Requires Alexandria access and no zero data retention (403 otherwise); free.",
            }),
            Type.Null(),
          ]),
        ),
      }),
    ),
  },
  { ref: 'ScrapeResponse' },
)

export type ScrapeResponse = Static<typeof ScrapeResponseSchema>

export const FindToolsOptionsSchema = Type.Object(
  {
    query: Type.Optional(
      Type.String({
        description:
          'Natural-language description of the data you need. Returns tools that match by meaning.',
      }),
    ),
    urls: Type.Optional(
      Type.Array(Type.String({ format: 'uri' }), {
        description: 'Website URLs. Returns tools whose provider matches the domain of a URL.',
      }),
    ),
    providers: Type.Optional(
      Type.Array(Type.String(), { description: 'Provider IDs to browse, e.g. `particle`.' }),
    ),
    categories: Type.Optional(
      Type.Array(Type.String(), { description: 'Category IDs to browse.' }),
    ),
    groups: Type.Optional(Type.Array(Type.String(), { description: 'Group IDs to browse.' })),
    capabilities: Type.Optional(
      Type.Array(Type.String(), { description: 'Exact capability IDs to return.' }),
    ),
    level: Type.Optional(
      Type.Union([Type.Literal('providers'), Type.Literal('groups'), Type.Literal('tools')], {
        description: 'The catalogue level to list in `items`.',
      }),
    ),
    expand: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('options'), Type.Literal('response'), Type.Literal('examples')]),
        {
          description:
            'Contract parts to include on each tool. Use `["options", "response"]` for inputs and output shape, add `examples` for example payloads, or use `[]` for compact results.',
        },
      ),
    ),
    limit: Type.Optional(
      Type.Integer({ minimum: 1, description: 'Maximum number of items on the page.' }),
    ),
    offset: Type.Optional(
      Type.Integer({ minimum: 0, description: 'Number of items to skip, for pagination.' }),
    ),
  },
  {
    ref: 'FindToolsOptions',
    description:
      'Options for the Find Tools capability (`provider: firecrawl`, `capability: find-tools`) in an `alexandria` call. Find Tools is free and does not execute the tools it returns. All fields are optional. Selectors narrow the results.',
  },
)

export type FindToolsOptions = Static<typeof FindToolsOptionsSchema>

export const AlexandriaCallSchema = Type.Object(
  {
    provider: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'The catalogued provider to call, e.g. `fred`.',
    }),
    capability: Type.String({
      minLength: 1,
      maxLength: 200,
      description: 'The provider-relative capability to invoke, e.g. `series/observations`.',
    }),
    options: Type.Optional(
      Type.Union(
        [
          FindToolsOptionsSchema,
          Type.Any({
            description: 'Options for any other capability, as its contract defines them.',
          }),
        ],
        {
          description:
            'Capability-specific options passed through to the provider tool. For Find Tools (`provider: firecrawl`, `capability: find-tools`), use `FindToolsOptions`.',
          default: {},
        },
      ),
    ),
  },
  {
    ref: 'AlexandriaCall',
    description: 'A single provider tool to execute from the Alexandria catalogue.',
  },
)

export type AlexandriaCall = Static<typeof AlexandriaCallSchema>

export const FindToolsDataSchema = Type.Object(
  {
    level: Type.Union([Type.Literal('providers'), Type.Literal('groups'), Type.Literal('tools')], {
      description: 'The catalogue level of the items on this page.',
    }),
    items: Type.Array(
      Type.Object({
        id: Type.String({ description: "The entry's identifier." }),
        name: Type.String({ description: 'Human-readable name of the entry.' }),
        next: Type.Optional(AlexandriaCallSchema),
        execute: Type.Optional(
          Type.Object(
            { provider: Type.String(), capability: Type.String() },
            {
              description:
                'The `provider` and `capability` to put in an `alexandria` call to execute this tool.',
            },
          ),
        ),
      }),
      {
        description:
          'Catalogue entries at `level`. At the `tools` level, each item also has the tool fields of `DiscoveredTool` (`provider`, `capability`, `description`, `creditsCost`, `perRecord`), plus `options` and `response` when `expand` asks for them.',
      },
    ),
    total: Type.Integer({
      minimum: 0,
      description: 'Total number of entries that match the selectors.',
    }),
    next: Type.Optional(Type.Union([AlexandriaCallSchema, Type.Null()])),
  },
  {
    ref: 'FindToolsData',
    description:
      'One page of the Alexandria catalogue, returned in `data.alexandria[].data` for a Find Tools call. The call costs 0 credits.',
  },
)

export type FindToolsData = Static<typeof FindToolsDataSchema>

export const AlexandriaResultSchema = Type.Union(
  [
    Type.Object({
      provider: Type.String({ description: 'The provider that was called.' }),
      capability: Type.String({ description: 'The capability that was invoked.' }),
      creditsCost: Type.Integer({ minimum: 0, description: 'Credits charged for this call.' }),
      data: Type.Union(
        [
          FindToolsDataSchema,
          Type.Any({
            description: 'The response of any other capability, as its contract defines it.',
          }),
        ],
        {
          description:
            "The provider's response payload. For Find Tools (`provider: firecrawl`, `capability: find-tools`), this is a `FindToolsData` page.",
        },
      ),
      records: Type.Optional(
        Type.Integer({ description: 'Number of records returned, when applicable.' }),
      ),
      upstreamStatus: Type.Optional(
        Type.Integer({
          description: 'HTTP status code returned by the upstream provider, when applicable.',
        }),
      ),
    }),
    Type.Object({
      provider: Type.Optional(Type.String({ description: 'The provider that was called.' })),
      capability: Type.Optional(Type.String({ description: 'The capability that was invoked.' })),
      creditsCost: Type.Optional(
        Type.Integer({ description: 'Always 0 for a failed call.', default: 0 }),
      ),
      error: Type.Object({
        code: Type.String({ description: 'Machine-readable error code for this call.' }),
        message: Type.String({ description: 'Human-readable error message for this call.' }),
        status: Type.Optional(
          Type.Integer({
            description: 'HTTP status code returned by the upstream provider, when applicable.',
          }),
        ),
      }),
    }),
  ],
  {
    ref: 'AlexandriaResult',
    description:
      'The outcome of one executed Alexandria call, returned in the same order as the request.',
  },
)

export type AlexandriaResult = Static<typeof AlexandriaResultSchema>

export const AlexandriaScrapeResponseSchema = Type.Object(
  {
    success: Type.Boolean({ examples: [true] }),
    scrape_id: Type.String({
      description:
        'Identifier for this request. A completed request replays the same response and `scrape_id` when retried with the same `x-request-id`.',
    }),
    data: Type.Object({
      alexandria: Type.Array(AlexandriaResultSchema, {
        description:
          'Results for each requested Alexandria call, in the same order as the request.',
      }),
      creditsCost: Type.Integer({ description: 'Sum of `creditsCost` across successful items.' }),
    }),
  },
  {
    ref: 'AlexandriaScrapeResponse',
    description:
      'Response returned when the request executed Alexandria provider tools instead of scraping a URL.',
  },
)

export type AlexandriaScrapeResponse = Static<typeof AlexandriaScrapeResponseSchema>

export const CrawlStatusResponseObjSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description:
          'The current status of the crawl. Can be `scraping`, `completed`, or `failed`.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of pages that were attempted to be crawled.' }),
    ),
    completed: Type.Optional(
      Type.Integer({ description: 'The number of pages that have been successfully crawled.' }),
    ),
    creditsUsed: Type.Optional(
      Type.Integer({ description: 'The number of credits used for the crawl.' }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the crawl will expire.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the crawl was started.',
      }),
    ),
    completedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the crawl finished. Present only when the crawl is in a terminal state (`completed`, `failed`, or `cancelled`).',
      }),
    ),
    duration: Type.Optional(
      Type.Number({
        description:
          'Crawl duration in seconds. For terminal crawls, this is the elapsed time from `createdAt` to `completedAt`. For in-progress crawls, it is the elapsed time from `createdAt` to now.',
      }),
    ),
    next: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL to retrieve the next 10MB of data. Returned if the crawl is not completed or if the response is larger than 10MB.',
        }),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          markdown: Type.Optional(Type.String()),
          pages: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Object({
                  pageNumber: Type.Optional(
                    Type.Integer({ description: '1-based physical PDF page number.' }),
                  ),
                  markdown: Type.Optional(Type.String()),
                }),
                {
                  description:
                    'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
                },
              ),
              Type.Null(),
            ]),
          ),
          blocks: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Object({
                  pageNumber: Type.Optional(
                    Type.Integer({ description: '1-based physical PDF page number.' }),
                  ),
                  width: Type.Optional(
                    Type.Union([
                      Type.Number({
                        description:
                          'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  height: Type.Optional(
                    Type.Union([
                      Type.Number({
                        description:
                          'Page render height in px. Null for pages that never rendered.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  status: Type.Optional(
                    Type.String({ description: 'Page-level rollup: ok | partial | failed.' }),
                  ),
                  items: Type.Optional(
                    Type.Array(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description:
                              'Stable within a response: p<page>.b<index in reading order>.',
                          }),
                        ),
                        type: Type.Optional(
                          Type.String({
                            description:
                              'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                          }),
                        ),
                        label: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Raw layout-model label, passthrough for forward compatibility.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        bbox: Type.Optional(
                          Type.Union([
                            Type.Array(Type.Number(), {
                              minItems: 4,
                              maxItems: 4,
                              description:
                                '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        content: Type.Optional(
                          Type.String({
                            description:
                              'Markdown fragment this block contributed to the document markdown.',
                          }),
                        ),
                        markdownSpan: Type.Optional(
                          Type.Union([
                            Type.Array(Type.Integer(), {
                              minItems: 2,
                              maxItems: 2,
                              description:
                                "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                            }),
                            Type.Null(),
                          ]),
                        ),
                        readingOrder: Type.Optional(Type.Integer()),
                        source: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        confidence: Type.Optional(
                          Type.Object({
                            layout: Type.Optional(
                              Type.Union([
                                Type.Number({
                                  description:
                                    'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ocr: Type.Optional(
                              Type.Union([
                                Type.Number({
                                  description:
                                    'Text confidence when the source path provides one; null otherwise.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
                {
                  description:
                    'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
                },
              ),
              Type.Null(),
            ]),
          ),
          html: Type.Optional(
            Type.Union([
              Type.String({
                description: 'HTML version of the content on page if `includeHtml`  is true',
              }),
              Type.Null(),
            ]),
          ),
          rawHtml: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Raw HTML content of the page if `includeRawHtml`  is true',
              }),
              Type.Null(),
            ]),
          ),
          rawBase64: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
              }),
              Type.Null(),
            ]),
          ),
          links: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of links on the page if `includeLinks` is true',
            }),
          ),
          screenshot: Type.Optional(
            Type.Union([
              Type.String({ description: 'Screenshot of the page if `includeScreenshot` is true' }),
              Type.Null(),
            ]),
          ),
          metadata: Type.Optional(
            Type.Object({
              title: Type.Optional(
                Type.Union([Type.String(), Type.Array(Type.String())], {
                  description: 'Title extracted from the page, can be a string or array of strings',
                }),
              ),
              description: Type.Optional(
                Type.Union([Type.String(), Type.Array(Type.String())], {
                  description:
                    'Description extracted from the page, can be a string or array of strings',
                }),
              ),
              language: Type.Optional(
                Type.Union([
                  Type.Union([Type.String(), Type.Array(Type.String())], {
                    description:
                      'Language extracted from the page, can be a string or array of strings',
                  }),
                  Type.Null(),
                ]),
              ),
              sourceURL: Type.Optional(
                Type.String({
                  format: 'uri',
                  description:
                    "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                }),
              ),
              url: Type.Optional(
                Type.String({
                  format: 'uri',
                  description: 'The final URL of the page after all redirects have been followed.',
                }),
              ),
              keywords: Type.Optional(
                Type.Union([Type.String(), Type.Array(Type.String())], {
                  description:
                    'Keywords extracted from the page, can be a string or array of strings',
                }),
              ),
              ogLocaleAlternate: Type.Optional(
                Type.Array(Type.String(), { description: 'Alternative locales for the page' }),
              ),
              '<any other metadata> ': Type.Optional(Type.String()),
              statusCode: Type.Optional(
                Type.Integer({ description: 'The status code of the page' }),
              ),
              numPages: Type.Optional(
                Type.Integer({
                  description:
                    'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                }),
              ),
              totalPages: Type.Optional(
                Type.Integer({
                  description:
                    "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                }),
              ),
              error: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The error message of the page' }),
                  Type.Null(),
                ]),
              ),
              concurrencyLimited: Type.Optional(
                Type.Boolean({
                  description: 'Whether this scrape was throttled due to team concurrency limits',
                }),
              ),
              concurrencyQueueDurationMs: Type.Optional(
                Type.Number({
                  description:
                    'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
                }),
              ),
            }),
          ),
        }),
        { description: 'The data of the crawl.' },
      ),
    ),
  },
  { ref: 'CrawlStatusResponseObj' },
)

export type CrawlStatusResponseObj = Static<typeof CrawlStatusResponseObjSchema>

export const CrawlErrorsResponseObjSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(Type.String()),
          timestamp: Type.Optional(
            Type.Union([Type.String({ description: 'ISO timestamp of failure' }), Type.Null()]),
          ),
          url: Type.Optional(Type.String({ description: 'Scraped URL' })),
          error: Type.Optional(Type.String({ description: 'Error message' })),
        }),
        { description: 'Errored scrape jobs and error details' },
      ),
    ),
    robotsBlocked: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of URLs that were attempted in scraping but were blocked by robots.txt',
      }),
    ),
  },
  { ref: 'CrawlErrorsResponseObj' },
)

export type CrawlErrorsResponseObj = Static<typeof CrawlErrorsResponseObjSchema>

export const BatchScrapeStatusResponseObjSchema = Type.Object(
  {
    status: Type.Optional(
      Type.String({
        description:
          'The current status of the batch scrape. Can be `scraping`, `completed`, or `failed`.',
      }),
    ),
    total: Type.Optional(
      Type.Integer({ description: 'The total number of pages that were attempted to be scraped.' }),
    ),
    completed: Type.Optional(
      Type.Integer({ description: 'The number of pages that have been successfully scraped.' }),
    ),
    creditsUsed: Type.Optional(
      Type.Integer({ description: 'The number of credits used for the batch scrape.' }),
    ),
    expiresAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the batch scrape will expire.',
      }),
    ),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the batch scrape was started.',
      }),
    ),
    completedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch scrape finished. Present only when the batch scrape is in a terminal state (`completed`, `failed`, or `cancelled`).',
      }),
    ),
    duration: Type.Optional(
      Type.Number({
        description:
          'Batch scrape duration in seconds. For terminal batch scrapes, this is the elapsed time from `createdAt` to `completedAt`. For in-progress batch scrapes, it is the elapsed time from `createdAt` to now.',
      }),
    ),
    next: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The URL to retrieve the next 10MB of data. Returned if the batch scrape is not completed or if the response is larger than 10MB.',
        }),
        Type.Null(),
      ]),
    ),
    data: Type.Optional(
      Type.Array(
        Type.Object({
          markdown: Type.Optional(Type.String()),
          pages: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Object({
                  pageNumber: Type.Optional(
                    Type.Integer({ description: '1-based physical PDF page number.' }),
                  ),
                  markdown: Type.Optional(Type.String()),
                }),
                {
                  description:
                    'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
                },
              ),
              Type.Null(),
            ]),
          ),
          blocks: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Object({
                  pageNumber: Type.Optional(
                    Type.Integer({ description: '1-based physical PDF page number.' }),
                  ),
                  width: Type.Optional(
                    Type.Union([
                      Type.Number({
                        description:
                          'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  height: Type.Optional(
                    Type.Union([
                      Type.Number({
                        description:
                          'Page render height in px. Null for pages that never rendered.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                  status: Type.Optional(
                    Type.String({ description: 'Page-level rollup: ok | partial | failed.' }),
                  ),
                  items: Type.Optional(
                    Type.Array(
                      Type.Object({
                        id: Type.Optional(
                          Type.String({
                            description:
                              'Stable within a response: p<page>.b<index in reading order>.',
                          }),
                        ),
                        type: Type.Optional(
                          Type.String({
                            description:
                              'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                          }),
                        ),
                        label: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Raw layout-model label, passthrough for forward compatibility.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        bbox: Type.Optional(
                          Type.Union([
                            Type.Array(Type.Number(), {
                              minItems: 4,
                              maxItems: 4,
                              description:
                                '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        content: Type.Optional(
                          Type.String({
                            description:
                              'Markdown fragment this block contributed to the document markdown.',
                          }),
                        ),
                        markdownSpan: Type.Optional(
                          Type.Union([
                            Type.Array(Type.Integer(), {
                              minItems: 2,
                              maxItems: 2,
                              description:
                                "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                            }),
                            Type.Null(),
                          ]),
                        ),
                        readingOrder: Type.Optional(Type.Integer()),
                        source: Type.Optional(
                          Type.Union([
                            Type.String({
                              description:
                                'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                            }),
                            Type.Null(),
                          ]),
                        ),
                        confidence: Type.Optional(
                          Type.Object({
                            layout: Type.Optional(
                              Type.Union([
                                Type.Number({
                                  description:
                                    'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                            ocr: Type.Optional(
                              Type.Union([
                                Type.Number({
                                  description:
                                    'Text confidence when the source path provides one; null otherwise.',
                                }),
                                Type.Null(),
                              ]),
                            ),
                          }),
                        ),
                      }),
                    ),
                  ),
                }),
                {
                  description:
                    'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
                },
              ),
              Type.Null(),
            ]),
          ),
          html: Type.Optional(
            Type.Union([
              Type.String({
                description: 'HTML version of the content on page if `includeHtml`  is true',
              }),
              Type.Null(),
            ]),
          ),
          rawHtml: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Raw HTML content of the page if `includeRawHtml`  is true',
              }),
              Type.Null(),
            ]),
          ),
          rawBase64: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
              }),
              Type.Null(),
            ]),
          ),
          links: Type.Optional(
            Type.Array(Type.String(), {
              description: 'List of links on the page if `includeLinks` is true',
            }),
          ),
          screenshot: Type.Optional(
            Type.Union([
              Type.String({ description: 'Screenshot of the page if `includeScreenshot` is true' }),
              Type.Null(),
            ]),
          ),
          metadata: Type.Optional(
            Type.Object({
              title: Type.Optional(
                Type.Union([Type.String(), Type.Array(Type.String())], {
                  description: 'Title extracted from the page, can be a string or array of strings',
                }),
              ),
              description: Type.Optional(
                Type.Union([Type.String(), Type.Array(Type.String())], {
                  description:
                    'Description extracted from the page, can be a string or array of strings',
                }),
              ),
              language: Type.Optional(
                Type.Union([
                  Type.Union([Type.String(), Type.Array(Type.String())], {
                    description:
                      'Language extracted from the page, can be a string or array of strings',
                  }),
                  Type.Null(),
                ]),
              ),
              sourceURL: Type.Optional(
                Type.String({
                  format: 'uri',
                  description:
                    "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                }),
              ),
              url: Type.Optional(
                Type.String({
                  format: 'uri',
                  description: 'The final URL of the page after all redirects have been followed.',
                }),
              ),
              keywords: Type.Optional(
                Type.Union([Type.String(), Type.Array(Type.String())], {
                  description:
                    'Keywords extracted from the page, can be a string or array of strings',
                }),
              ),
              ogLocaleAlternate: Type.Optional(
                Type.Array(Type.String(), { description: 'Alternative locales for the page' }),
              ),
              '<any other metadata> ': Type.Optional(Type.String()),
              statusCode: Type.Optional(
                Type.Integer({ description: 'The status code of the page' }),
              ),
              numPages: Type.Optional(
                Type.Integer({
                  description:
                    'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                }),
              ),
              totalPages: Type.Optional(
                Type.Integer({
                  description:
                    "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                }),
              ),
              error: Type.Optional(
                Type.Union([
                  Type.String({ description: 'The error message of the page' }),
                  Type.Null(),
                ]),
              ),
              concurrencyLimited: Type.Optional(
                Type.Boolean({
                  description: 'Whether this scrape was throttled due to team concurrency limits',
                }),
              ),
              concurrencyQueueDurationMs: Type.Optional(
                Type.Number({
                  description:
                    'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
                }),
              ),
            }),
          ),
        }),
        { description: 'The data of the batch scrape.' },
      ),
    ),
  },
  { ref: 'BatchScrapeStatusResponseObj' },
)

export type BatchScrapeStatusResponseObj = Static<typeof BatchScrapeStatusResponseObjSchema>

export const CrawlResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    url: Type.Optional(Type.String({ format: 'uri' })),
  },
  { ref: 'CrawlResponse' },
)

export type CrawlResponse = Static<typeof CrawlResponseSchema>

export const BatchScrapeResponseObjSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    url: Type.Optional(Type.String({ format: 'uri' })),
    invalidURLs: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'BatchScrapeResponseObj' },
)

export type BatchScrapeResponseObj = Static<typeof BatchScrapeResponseObjSchema>

export const MapResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    links: Type.Optional(
      Type.Array(
        Type.Object({
          url: Type.String({ format: 'uri' }),
          title: Type.Optional(
            Type.String({ description: 'The title of the page, if available.' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'A description of the page, if available.' }),
          ),
        }),
      ),
    ),
  },
  { ref: 'MapResponse' },
)

export type MapResponse = Static<typeof MapResponseSchema>

export const ExtractResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    id: Type.Optional(Type.String()),
    invalidURLs: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), {
          description:
            'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'ExtractResponse' },
)

export type ExtractResponse = Static<typeof ExtractResponseSchema>

export const ExtractStatusResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    data: Type.Optional(Type.Object({})),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('completed'),
          Type.Literal('processing'),
          Type.Literal('failed'),
          Type.Literal('cancelled'),
        ],
        { description: 'The current status of the extract job' },
      ),
    ),
    expiresAt: Type.Optional(Type.String({ format: 'date-time' })),
    tokensUsed: Type.Optional(
      Type.Integer({
        description:
          'The number of tokens used by the extract job. Only available if the job is completed.',
      }),
    ),
  },
  { ref: 'ExtractStatusResponse' },
)

export type ExtractStatusResponse = Static<typeof ExtractStatusResponseSchema>

export const SearchFeedbackRequestSchema = Type.Object(
  {
    rating: Type.Union([Type.Literal('good'), Type.Literal('partial'), Type.Literal('bad')]),
    valuableSources: Type.Optional(
      Type.Array(
        Type.Object({
          url: Type.String({ format: 'uri' }),
          reason: Type.Optional(Type.String({ maxLength: 1000 })),
        }),
        { maxItems: 50 },
      ),
    ),
    missingContent: Type.Optional(
      Type.Array(
        Type.Object({
          topic: Type.String({ minLength: 1, maxLength: 200 }),
          description: Type.Optional(Type.String({ maxLength: 2000 })),
        }),
        { maxItems: 20 },
      ),
    ),
    querySuggestions: Type.Optional(Type.String({ maxLength: 2000 })),
    origin: Type.Optional(Type.String({ default: 'api' })),
    integration: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  {
    ref: 'SearchFeedbackRequest',
    description:
      "For 'good', include valuableSources. For 'partial', include valuableSources or missingContent. For 'bad', include missingContent or querySuggestions.",
  },
)

export type SearchFeedbackRequest = Static<typeof SearchFeedbackRequestSchema>

export const SupportAskRequestSchema = Type.Object(
  {
    question: Type.String({ description: 'Question or issue for the support agent to diagnose.' }),
    rationale: Type.Optional(
      Type.String({
        description: 'Optional context about what the end user is trying to accomplish.',
      }),
    ),
  },
  { ref: 'SupportAskRequest' },
)

export type SupportAskRequest = Static<typeof SupportAskRequestSchema>

export const SupportAskResponseSchema = Type.Object(
  {
    answer: Type.Optional(Type.String({ description: 'Diagnosis and recommended fix.' })),
    confidence: Type.Optional(
      Type.Union([Type.Literal('high'), Type.Literal('medium'), Type.Literal('low')]),
    ),
    fixParameters: Type.Optional(
      Type.Union([
        Type.Any({ description: 'Machine-readable API parameters that may fix the issue.' }),
        Type.Null(),
      ]),
    ),
    validation: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'Validation result when the support agent tested or attempted a fix.',
        }),
        Type.Null(),
      ]),
    ),
    feedback: Type.Optional(
      Type.Union([
        Type.Any({
          description: 'Present when the support agent is blocked or needs more information.',
        }),
        Type.Null(),
      ]),
    ),
    durationMs: Type.Optional(
      Type.Integer({ description: 'Total support-agent execution time in milliseconds.' }),
    ),
  },
  { ref: 'SupportAskResponse' },
)

export type SupportAskResponse = Static<typeof SupportAskResponseSchema>

export const SupportProxyErrorResponseSchema = Type.Object(
  { error: Type.Optional(Type.String({ description: 'Support proxy or upstream error code.' })) },
  { ref: 'SupportProxyErrorResponse' },
)

export type SupportProxyErrorResponse = Static<typeof SupportProxyErrorResponseSchema>

export const ResearchIdMapSchema = Type.Record(Type.String(), Type.Array(Type.String()), {
  ref: 'ResearchIdMap',
  description: 'Source identifiers grouped by namespace.',
  examples: [{ arxiv: ['2105.05233'] }],
})

export type ResearchIdMap = Static<typeof ResearchIdMapSchema>

export const ResearchPaperSignalsSchema = Type.Object(
  {
    structural: Type.Number({ description: 'Raw structural graph signal.' }),
    semantic: Type.Number({ description: 'Semantic score from the intent search.' }),
    articleRank: Type.Number({ description: 'Structural expansion article-rank score.' }),
    seedOverlap: Type.Integer({
      minimum: 0,
      description: 'Number of distinct seeds connected to this candidate.',
    }),
  },
  { ref: 'ResearchPaperSignals' },
)

export type ResearchPaperSignals = Static<typeof ResearchPaperSignalsSchema>

export const ResearchPaperResultSchema = Type.Object(
  {
    paperId: Type.String({
      description: 'Canonical paper id, or web:<url> for SERP-discovered display results.',
    }),
    primaryId: Type.String({
      description:
        'Preferred cite/fetch id such as arxiv:<id>, pmid:<id>, pmcid:<id>, or doi:<id>.',
    }),
    ids: Type.Optional(ResearchIdMapSchema),
    title: Type.String(),
    abstract: Type.String(),
    score: Type.Number(),
    signals: Type.Optional(ResearchPaperSignalsSchema),
  },
  { ref: 'ResearchPaperResult' },
)

export type ResearchPaperResult = Static<typeof ResearchPaperResultSchema>

export const ResearchPaperMetadataSchema = Type.Object(
  {
    paperId: Type.String({ description: 'Canonical paper id.' }),
    ids: Type.Optional(ResearchIdMapSchema),
    title: Type.String(),
    abstract: Type.String(),
    authors: Type.Optional(Type.String({ description: 'Comma-joined author names.' })),
    categories: Type.Optional(Type.Array(Type.String(), { description: 'Paper categories.' })),
    createdDate: Type.Optional(Type.String({ description: 'Original creation date string.' })),
    updateDate: Type.Optional(Type.String({ description: 'Last-updated date string.' })),
  },
  { ref: 'ResearchPaperMetadata' },
)

export type ResearchPaperMetadata = Static<typeof ResearchPaperMetadataSchema>

export const ResearchPassageSchema = Type.Object(
  {
    text: Type.String({ description: 'In-body passage text. May include markdown tables.' }),
    score: Type.Number({ description: 'Dense similarity score for the passage.' }),
  },
  { ref: 'ResearchPassage' },
)

export type ResearchPassage = Static<typeof ResearchPassageSchema>

export const ResearchSearchPapersResponseSchema = Type.Object(
  { success: Type.Boolean(), results: Type.Array(ResearchPaperResultSchema) },
  { ref: 'ResearchSearchPapersResponse' },
)

export type ResearchSearchPapersResponse = Static<typeof ResearchSearchPapersResponseSchema>

export const ResearchPaperMetadataResponseSchema = Type.Object(
  { success: Type.Boolean(), paper: ResearchPaperMetadataSchema },
  { ref: 'ResearchPaperMetadataResponse' },
)

export type ResearchPaperMetadataResponse = Static<typeof ResearchPaperMetadataResponseSchema>

export const ResearchReadPaperResponseSchema = Type.Object(
  {
    success: Type.Boolean(),
    paper: ResearchPaperMetadataSchema,
    paperId: Type.String(),
    query: Type.String(),
    passages: Type.Array(ResearchPassageSchema),
  },
  { ref: 'ResearchReadPaperResponse' },
)

export type ResearchReadPaperResponse = Static<typeof ResearchReadPaperResponseSchema>

export const ResearchSimilarPapersResponseSchema = Type.Object(
  {
    success: Type.Boolean(),
    results: Type.Array(ResearchPaperResultSchema),
    poolSize: Type.Integer({ minimum: 0 }),
    truncated: Type.Boolean(),
    note: Type.Optional(Type.Union([Type.String(), Type.Null()])),
  },
  { ref: 'ResearchSimilarPapersResponse' },
)

export type ResearchSimilarPapersResponse = Static<typeof ResearchSimilarPapersResponseSchema>

export const DeveloperSearchResultSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Stable result id, such as `issue:owner/repo#123`. The prefix is the result kind.',
        examples: ['issue:firecrawl/firecrawl#1234'],
      }),
    ),
    url: Type.Optional(Type.String({ format: 'uri' })),
    title: Type.Optional(
      Type.String({
        description:
          'Frequently absent on `doc` results, where the source page carries no usable title. Fall back to `url`.',
      }),
    ),
    passages: Type.Optional(
      Type.Array(
        Type.Object({
          text: Type.Optional(Type.String()),
          citation_url: Type.Optional(
            Type.String({ format: 'uri', description: 'URL to cite for this passage.' }),
          ),
          truncated: Type.Optional(
            Type.Boolean({
              description: 'Present and true when `text` omits bytes from the full passage.',
            }),
          ),
          served_span: Type.Optional(
            Type.Object(
              { start: Type.Integer({ minimum: 0 }), end: Type.Integer({ minimum: 0 }) },
              {
                description:
                  'Byte offsets of `text` within the full passage when it is one contiguous span. Absent for table context assembled from separate rows.',
              },
            ),
          ),
          full_tokens_est: Type.Optional(
            Type.Integer({
              minimum: 0,
              description: 'Approximate token count of the full passage.',
            }),
          ),
        }),
        { description: 'Matched passages in markdown, so tables and code blocks survive.' },
      ),
    ),
    license: Type.Optional(
      Type.String({
        description:
          'SPDX license id, verbatim, including `NOASSERTION`. Absent when the license is not known.',
        examples: ['MIT'],
      }),
    ),
  },
  { ref: 'DeveloperSearchResult' },
)

export type DeveloperSearchResult = Static<typeof DeveloperSearchResultSchema>

export const DeveloperSearchResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    results: Type.Optional(Type.Array(DeveloperSearchResultSchema)),
    coverage: Type.Optional(
      Type.Object(
        {
          doc: Type.Optional(
            Type.Union([
              Type.Literal('ok'),
              Type.Literal('degraded'),
              Type.Literal('unavailable'),
              Type.Literal('skipped'),
            ]),
          ),
          issue: Type.Optional(
            Type.Union([
              Type.Literal('ok'),
              Type.Literal('degraded'),
              Type.Literal('unavailable'),
              Type.Literal('skipped'),
            ]),
          ),
          pull_request: Type.Optional(
            Type.Union([
              Type.Literal('ok'),
              Type.Literal('degraded'),
              Type.Literal('unavailable'),
              Type.Literal('skipped'),
            ]),
          ),
          readme: Type.Optional(
            Type.Union([
              Type.Literal('ok'),
              Type.Literal('degraded'),
              Type.Literal('unavailable'),
              Type.Literal('skipped'),
            ]),
          ),
        },
        {
          description:
            'Outcome for each result type. Check this when an expected result type is missing: `skipped` means your `types` value did not ask for that type, while `degraded` or `unavailable` means the gap came from the index or from a filter, not from the query. A repository filter is one such cause — see [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
        },
      ),
    ),
    reranked: Type.Optional(
      Type.Boolean({ description: 'Whether the ranked list went through the reranking stage.' }),
    ),
    repos: Type.Optional(
      Type.Array(
        Type.Object({
          repo: Type.Optional(Type.String()),
          indexed: Type.Optional(Type.Boolean()),
          types: Type.Optional(
            Type.Object(
              {
                issue: Type.Optional(Type.Boolean()),
                pullRequest: Type.Optional(Type.Boolean()),
                readme: Type.Optional(Type.Boolean()),
              },
              {
                description:
                  'Which result types are indexed for this repository: `issue`, `pullRequest`, and `readme`.',
              },
            ),
          ),
        }),
        {
          description:
            'Present only when `repos` was sent. Echoes each slug with whether it is indexed, plus a per-type breakdown under `types`.',
          examples: [
            [
              {
                repo: 'firecrawl/firecrawl',
                indexed: true,
                types: { issue: true, pullRequest: true, readme: true },
              },
            ],
          ],
        },
      ),
    ),
    sources: Type.Optional(
      Type.Array(
        Type.Object({
          source: Type.Optional(Type.String()),
          indexed: Type.Optional(Type.Boolean()),
        }),
        {
          description:
            'Present only when `sources` was sent. Reports each id exactly as requested along with whether it is indexed. `indexed: true` means the source has a published generation, so documentation evidence from it may appear; `indexed: false` means nothing from that id can match, which distinguishes an id that is not in the index from a query that simply found nothing.',
          examples: [
            [
              { source: 'some-docs-site', indexed: true },
              { source: 'unknown-docs-site', indexed: false },
            ],
          ],
        },
      ),
    ),
  },
  { ref: 'DeveloperSearchResponse' },
)

export type DeveloperSearchResponse = Static<typeof DeveloperSearchResponseSchema>

export const GovSearchResponseSchema = Type.Object(
  {
    success: Type.Optional(Type.Boolean()),
    data: Type.Optional(
      Type.Object({
        web: Type.Optional(
          Type.Array(
            Type.Object({
              url: Type.Optional(Type.String({ format: 'uri' })),
              title: Type.Optional(Type.String()),
              description: Type.Optional(
                Type.String({ description: 'Matched snippet from the source document.' }),
              ),
              position: Type.Optional(
                Type.Integer({ description: '1-based rank in the result list.' }),
              ),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'GovSearchResponse' },
)

export type GovSearchResponse = Static<typeof GovSearchResponseSchema>

export const EndpointFeedbackRequestSchema = Type.Intersect(
  [
    SearchFeedbackRequestSchema,
    Type.Object(
      {
        endpoint: Type.Union([
          Type.Literal('search'),
          Type.Literal('scrape'),
          Type.Literal('parse'),
          Type.Literal('map'),
        ]),
        jobId: Type.String({ format: 'uuid' }),
        issues: Type.Optional(
          Type.Array(Type.String({ pattern: '^[a-z0-9][a-z0-9_-]*$', maxLength: 80 }), {
            maxItems: 20,
          }),
        ),
        tags: Type.Optional(
          Type.Array(Type.String({ pattern: '^[a-z0-9][a-z0-9_-]*$', maxLength: 80 }), {
            maxItems: 20,
          }),
        ),
        note: Type.Optional(Type.String({ maxLength: 4000 })),
        url: Type.Optional(Type.String({ format: 'uri' })),
        pageNumbers: Type.Optional(Type.Array(Type.Integer({ minimum: 1 }), { maxItems: 100 })),
        metadata: Type.Optional(
          Type.Any({
            description:
              'Small endpoint-specific metadata object. Must be 8KB or smaller; do not include full endpoint results.',
          }),
        ),
        missingContent: Type.Optional(
          Type.Array(
            Type.Object({
              topic: Type.String({ minLength: 1, maxLength: 200 }),
              description: Type.Optional(Type.String({ maxLength: 2000 })),
            }),
            { maxItems: 50 },
          ),
        ),
      },
      {
        description:
          'Submit feedback for a v2 job. Include at least one substantive signal such as issues, note, valuableSources, missingContent, querySuggestions, url, or pageNumbers.',
      },
    ),
  ],
  { ref: 'EndpointFeedbackRequest' },
)

export type EndpointFeedbackRequest = Static<typeof EndpointFeedbackRequestSchema>

export const FeedbackResponseSchema = Type.Object(
  {
    success: Type.Boolean({ examples: [true] }),
    feedbackId: Type.String({ format: 'uuid' }),
    creditsRefunded: Type.Number(),
    alreadySubmitted: Type.Optional(Type.Boolean()),
    dailyCapReached: Type.Optional(Type.Boolean()),
    creditsRefundedToday: Type.Optional(Type.Number()),
    dailyRefundCap: Type.Optional(Type.Number()),
    warning: Type.Optional(Type.String()),
  },
  { ref: 'FeedbackResponse' },
)

export type FeedbackResponse = Static<typeof FeedbackResponseSchema>

export const FeedbackErrorResponseSchema = Type.Object(
  {
    success: Type.Boolean({ examples: [false] }),
    error: Type.String(),
    feedbackErrorCode: Type.Optional(Type.String()),
    details: Type.Optional(Type.Array(Type.Object({}))),
  },
  { ref: 'FeedbackErrorResponse' },
)

export type FeedbackErrorResponse = Static<typeof FeedbackErrorResponseSchema>

export const AgentPendingApprovalSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Send this as `approvalId`.' })),
    kind: Type.Optional(
      Type.Union([Type.Literal('calls'), Type.Literal('terms')], {
        description:
          '`calls`: paid provider calls held back by `requireApproval`. `terms`: providers whose data terms need accepting (`onTermsRequired: "ask"`). Absent on items written before terms offers existed, which are `calls`.',
      }),
    ),
    reason: Type.Optional(Type.String({ description: 'Why the agent wants to make these calls.' })),
    calls: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(
            Type.String({
              description: 'Pass in `exchange.approve.callIds` to approve only some calls.',
            }),
          ),
          provider: Type.Optional(Type.String()),
          capability: Type.Optional(Type.String()),
          input: Type.Optional(
            Type.Object({}, { description: 'The options the call would run with.' }),
          ),
          more: Type.Optional(
            Type.Array(Type.Object({}), {
              description: 'Further inputs the same call would run with.',
            }),
          ),
          creditsEstimate: Type.Optional(
            Type.Union([
              Type.Number({ description: 'Estimated credits, or null when unknown.' }),
              Type.Null(),
            ]),
          ),
        }),
        { description: 'The paid calls waiting for approval. Empty on a `terms` approval.' },
      ),
    ),
    terms: Type.Optional(
      Type.Array(
        Type.Object({
          provider: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          capability: Type.Optional(Type.String()),
          adds: Type.Optional(Type.String({ description: 'What the provider would add.' })),
          version: Type.Optional(Type.String({ description: 'The terms version.' })),
          digest: Type.Optional(
            Type.Union([
              Type.String({
                description: 'Null when the catalog published no digest; `terms/show` returns it.',
              }),
              Type.Null(),
            ]),
          ),
          url: Type.Optional(
            Type.String({ description: 'Where a person accepts the terms in the dashboard.' }),
          ),
        }),
        { description: 'On a `terms` approval, the providers whose terms need accepting.' },
      ),
    ),
    resolution: Type.Optional(
      Type.Union([
        Type.Object(
          {
            approved: Type.Optional(Type.Boolean()),
            callIds: Type.Optional(Type.Array(Type.String())),
            always: Type.Optional(Type.Boolean()),
            byRunId: Type.Optional(Type.String()),
          },
          { description: 'Null until a later turn answers the approval.' },
        ),
        Type.Null(),
      ]),
    ),
  },
  {
    ref: 'AgentPendingApproval',
    description:
      'What the turn stopped to ask. Answer it on the next turn of the thread with `exchange.approve` or `exchange.decline`.',
  },
)

export type AgentPendingApproval = Static<typeof AgentPendingApprovalSchema>

export const AgentExchangeSummarySchema = Type.Object(
  {
    enabled: Type.Optional(Type.Boolean()),
    toolkits: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Pinned providers. Empty or absent means every provider the team can use.',
      }),
    ),
    requireApproval: Type.Optional(Type.Boolean()),
    onTermsRequired: Type.Optional(Type.Union([Type.Literal('skip'), Type.Literal('ask')])),
    paidCalls: Type.Optional(Type.Integer({ description: 'Paid provider calls the run made.' })),
    creditsUsed: Type.Optional(
      Type.Union([
        Type.Number({ description: 'Credits the provider calls used, or null when unknown.' }),
        Type.Null(),
      ]),
    ),
    skippedProviders: Type.Optional(
      Type.Array(
        Type.Object({
          provider: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          capability: Type.Optional(Type.String()),
          adds: Type.Optional(Type.String({ description: 'What the provider would have added.' })),
          reason: Type.Optional(Type.Literal('terms_required')),
          version: Type.Optional(Type.String({ description: 'The terms version.' })),
          termsUrl: Type.Optional(
            Type.String({ description: 'Where a person accepts the terms in the dashboard.' }),
          ),
        }),
        {
          description:
            'Providers that would have helped but need data terms your team has not accepted. Any `onTermsRequired` mode.',
        },
      ),
    ),
    requiresAction: Type.Optional(
      Type.Object(
        {
          type: Type.Optional(Type.Literal('accept_terms')),
          approvalId: Type.Optional(
            Type.String({
              description: 'The `terms` `pendingApproval` to answer once the terms are accepted.',
            }),
          ),
          providers: Type.Optional(
            Type.Array(
              Type.Object({
                provider: Type.Optional(Type.String()),
                name: Type.Optional(Type.String()),
                capability: Type.Optional(Type.String()),
                adds: Type.Optional(Type.String()),
                version: Type.Optional(Type.String()),
                digest: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'Null when the catalog published no digest; `terms/show` returns it.',
                    }),
                    Type.Null(),
                  ]),
                ),
                url: Type.Optional(Type.String()),
                show: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'The `terms/show` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
                    },
                  ),
                ),
                accept: Type.Optional(
                  Type.Object(
                    {},
                    {
                      description:
                        'The `terms/accept` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
                    },
                  ),
                ),
              }),
            ),
          ),
        },
        {
          description:
            '`onTermsRequired: "ask"` only, when a terms offer ended the turn: the calls to view and accept each provider\'s terms. Nothing here runs for you, and `terms/accept` must only be called after your user explicitly agrees.',
        },
      ),
    ),
  },
  {
    ref: 'AgentExchangeSummary',
    description:
      'What the run did with Alexandria. `toolkits` and `requireApproval` are what the run resolved to after thread inheritance.',
  },
)

export type AgentExchangeSummary = Static<typeof AgentExchangeSummarySchema>

export const MonitorIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
