import { t } from 'elysia'

export const AuditMetadataSchema = t.Object(
  {
    username: t.String({
      maxLength: 1024,
      description: 'The username associated with the request.',
    }),
  },
  {
    additionalProperties: false,
    description:
      'User attribution included with SIEM logging events when SIEM Logging is enabled for the organization.',
  },
)

export const AgentTraceAgentSchema = t.Object(
  {
    id: t.String({ format: 'uuid' }),
    role: t.UnionEnum(['orchestrator', 'subagent', 'system'], { default: undefined }),
    name: t.String(),
    parentId: t.Optional(
      t.String({ format: 'uuid', description: 'ID of the parent agent (present on subagents).' }),
    ),
  },
  { description: 'Identity of the agent that emitted the event.' },
)

export const AgentTraceErrorSchema = t.Object(
  {
    code: t.UnionEnum(
      ['cancelled', 'credit_limit_reached', 'parent_finished', 'refused', 'internal'],
      { default: undefined },
    ),
    source: t.UnionEnum(['agent', 'tool', 'billing', 'system'], { default: undefined }),
    retryable: t.Boolean(),
    message: t.String(),
  },
  { description: 'Structured error attached to terminal and error events.' },
)

export const AgentTraceArtifactSchema = t.Object(
  {
    kind: t.UnionEnum(['json', 'markdown', 'html', 'screenshot', 'text'], { default: undefined }),
    artifactId: t.String(),
    path: t.Optional(
      t.String({ description: 'Workspace path of the artifact, e.g. /workspace/data.json.' }),
    ),
    snapshotId: t.String({
      format: 'uuid',
      description:
        "Pass to GET /agent/{jobId}/snapshots/{snapshotId} to fetch this snapshot's content.",
    }),
    change: t.UnionEnum(['init', 'partial', 'append', 'modify', 'update'], { default: undefined }),
    changedFields: t.Optional(t.Array(t.String())),
    itemCount: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sourceToolCallId: t.Optional(
      t.String({ description: 'The tool call that produced this change, when applicable.' }),
    ),
  },
  { description: 'Descriptor for a change to an output artifact.' },
)

export const AgentTraceEventSchema = t.Union(
  [
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('run.started', { description: 'Emitted when the run starts.' }),
      },
      { title: 'run.started' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('run.cancel_requested', {
          description: 'Emitted when cancellation is requested (via DELETE /agent/{jobId}).',
        }),
        reason: t.Literal('user'),
      },
      { title: 'run.cancel_requested' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('run.finished', { description: 'Terminal event for the run.' }),
        outcome: t.UnionEnum(
          ['succeeded', 'failed', 'cancelled', 'refused', 'credit_limit_reached'],
          { default: undefined },
        ),
        error: t.Union([AgentTraceErrorSchema, t.Null()]),
      },
      { title: 'run.finished' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('agent.started', {
          description: 'Emitted when an agent (orchestrator or subagent) starts.',
        }),
      },
      { title: 'agent.started' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('agent.finished', { description: 'Emitted when an agent finishes.' }),
        outcome: t.UnionEnum(['succeeded', 'failed', 'cancelled', 'refused'], {
          default: undefined,
        }),
        durationMs: t.Integer({ maximum: 9007199254740991 }),
        error: t.Union([AgentTraceErrorSchema, t.Null()]),
      },
      { title: 'agent.finished' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('browser.session.started', {
          description: 'Emitted when a browser session starts.',
        }),
        sessionId: t.String(),
      },
      { title: 'browser.session.started' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('browser.session.finished', {
          description: 'Emitted when a browser session finishes.',
        }),
        sessionId: t.String(),
        durationMs: t.Integer({ maximum: 9007199254740991 }),
      },
      { title: 'browser.session.finished' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('progress.reported', {
          description: 'Emitted when the orchestrator reports progress.',
        }),
        phase: t.UnionEnum(['planning', 'working', 'finalizing'], { default: undefined }),
        message: t.String(),
      },
      { title: 'progress.reported' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('reasoning.summary', {
          description: "A summary of the agent's reasoning.",
        }),
        text: t.String(),
      },
      { title: 'reasoning.summary' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('tool_call.started', { description: 'Emitted when a tool call starts.' }),
        toolCallId: t.String(),
        toolName: t.String(),
        parameters: t.Unknown(),
      },
      { title: 'tool_call.started' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('tool_call.finished', {
          description: 'Emitted when a tool call finishes.',
        }),
        toolCallId: t.String(),
        toolName: t.String(),
        result: t.Unknown(),
      },
      { title: 'tool_call.finished' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('artifact.updated', {
          description: 'Emitted when an output artifact changes.',
        }),
        artifact: AgentTraceArtifactSchema,
      },
      { title: 'artifact.updated' },
    ),
    t.Object(
      {
        schemaVersion: t.Literal(1),
        eventId: t.String({ format: 'uuid', description: 'Unique ID of this event.' }),
        runId: t.String({ format: 'uuid', description: 'The agent job ID this event belongs to.' }),
        occurredAt: t.Date(),
        producerSequence: t.Integer({
          maximum: 9007199254740991,
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
        agent: AgentTraceAgentSchema,
        type: t.Literal('error.occurred', {
          description: 'Emitted when a non-fatal error occurs during the run.',
        }),
        error: AgentTraceErrorSchema,
      },
      { title: 'error.occurred' },
    ),
  ],
  {
    description:
      'A canonical execution event from an agent run. Every event carries the envelope fields schemaVersion, eventId, runId, occurredAt, producerSequence and agent; the type field discriminates the variant. usage.recorded events are internal and never exposed, and agent.started events omit the model field.',
  },
)

export const SuccessResponseSchema = t.Object({ success: t.Optional(t.Boolean({ example: true })) })

export const MonitorScheduleSchema = t.Object(
  {
    cron: t.Optional(
      t.String({
        example: '*/30 * * * *',
        description: 'Five-field cron expression. Minimum interval is 5 minutes.',
      }),
    ),
    text: t.Optional(
      t.String({
        example: 'every 30 minutes',
        description:
          'Natural language schedule. Supported examples include `every 30 minutes`, `every 15 minutes starting at :07`, `hourly`, `every 2 hours`, `daily`, `daily at 9:00`, `daily at 9am`, `daily at 5:30 PM`, and `weekly`.',
      }),
    ),
    timezone: t.Optional(
      t.String({ example: 'UTC', description: 'IANA timezone for the schedule.', default: 'UTC' }),
    ),
  },
  { description: 'Schedule for monitor checks. Provide either `cron` or `text`.' },
)

export const MonitorWebhookSchema = t.Object(
  {
    url: t.String({ format: 'uri', description: 'The URL to send monitor webhooks to.' }),
    headers: t.Optional(
      t.Record(t.String(), t.String(), { description: 'Headers to send to the webhook URL.' }),
    ),
    metadata: t.Optional(
      t.Object({}, { description: 'Custom metadata included in webhook payloads.' }),
    ),
    events: t.Optional(
      t.Array(t.UnionEnum(['monitor.page', 'monitor.check.completed'], { default: undefined }), {
        description: 'Monitor webhook events to receive. Defaults to all monitor events.',
      }),
    ),
  },
  { description: 'Webhook destination for monitor page and check completion events.' },
)

export const MonitorNotificationSchema = t.Object({
  email: t.Optional(
    t.Object({
      enabled: t.Optional(t.Boolean({ default: false })),
      recipients: t.Optional(t.Array(t.String({ format: 'email' }), { maxItems: 25 })),
      includeDiffs: t.Optional(
        t.Boolean({
          description: 'Include changed page details in email summaries.',
          default: false,
        }),
      ),
    }),
  ),
})

export const FormatsSchema = t.Array(
  t.Union([
    t.Object({ type: t.Literal('markdown') }, { title: 'Markdown' }),
    t.Object({ type: t.Literal('summary') }, { title: 'Summary' }),
    t.Object({ type: t.Literal('html') }, { title: 'HTML' }),
    t.Object({ type: t.Literal('rawHtml') }, { title: 'Raw HTML' }),
    t.Object({ type: t.Literal('rawBase64') }, { title: 'Raw Base64' }),
    t.Object({ type: t.Literal('links') }, { title: 'Links' }),
    t.Object({ type: t.Literal('images') }, { title: 'Images' }),
    t.Object(
      {
        type: t.Literal('attributes'),
        selectors: t.Array(
          t.Object(
            {
              selector: t.String({ description: 'CSS selector to find elements.' }),
              attribute: t.String({
                description: 'Attribute name to extract (for example `data-vehicle-name` or `id`).',
              }),
            },
            { additionalProperties: false },
          ),
          { description: 'The elements and attributes to extract.' },
        ),
      },
      {
        title: 'Attributes',
        description:
          'Extract attribute values from the elements that match CSS selectors. Returns the values in the response `attributes` field.',
      },
    ),
    t.Object(
      {
        type: t.Literal('screenshot'),
        fullPage: t.Optional(
          t.Boolean({
            description:
              'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
            default: false,
          }),
        ),
        quality: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description:
              'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
          }),
        ),
        viewport: t.Optional(
          t.Object({
            width: t.Integer({
              maximum: 9007199254740991,
              description: 'The width of the viewport in pixels',
            }),
            height: t.Integer({
              maximum: 9007199254740991,
              description: 'The height of the viewport in pixels',
            }),
          }),
        ),
      },
      { title: 'Screenshot' },
    ),
    t.Object(
      {
        type: t.Literal('json'),
        schema: t.Optional(
          t.Object(
            {},
            {
              description:
                'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
            },
          ),
        ),
        prompt: t.Optional(t.String({ description: 'The prompt to use for the JSON output' })),
        checkPromptInjection: t.Optional(
          t.Boolean({
            description:
              'Deprecated: use the top-level `checkPromptInjection` scrape option, which this value is merged into. Defaults to false.',
            default: false,
            deprecated: true,
          }),
        ),
      },
      { title: 'JSON' },
    ),
    t.Object(
      {
        type: t.Literal('changeTracking'),
        modes: t.Optional(
          t.Array(t.UnionEnum(['git-diff', 'json'], { default: undefined }), {
            description:
              "The mode to use for change tracking. 'git-diff' provides a detailed diff, and 'json' compares extracted JSON data.",
          }),
        ),
        schema: t.Optional(
          t.Object(
            {},
            {
              description:
                "Schema for JSON extraction when using 'json' mode. Defines the structure of data to extract and compare. Must conform to [JSON Schema](https://json-schema.org/).",
            },
          ),
        ),
        prompt: t.Optional(
          t.String({
            description:
              "Prompt to use for change tracking when using 'json' mode. If not provided, the default prompt will be used.",
          }),
        ),
        tag: t.Optional(
          t.Union([
            t.String({
              description:
                'Tag to use for change tracking. Tags can separate change tracking history into separate "branches", where change tracking with a specific tagwill only compare to scrapes made in the same tag. If not provided, the default tag (null) will be used.',
              default: null,
            }),
            t.Null(),
          ]),
        ),
      },
      { title: 'Change Tracking' },
    ),
    t.Object({ type: t.Literal('branding') }, { title: 'Branding' }),
    t.Object({ type: t.Literal('product') }, { title: 'Product' }),
    t.Object({ type: t.Literal('menu') }, { title: 'Menu' }),
    t.Object(
      { type: t.Literal('audio') },
      {
        title: 'Audio',
        description:
          'Extract audio (MP3) from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
      },
    ),
    t.Object(
      { type: t.Literal('video') },
      {
        title: 'Video',
        description:
          'Extract best-quality video from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
      },
    ),
    t.Object(
      {
        type: t.Literal('question'),
        question: t.String({
          maxLength: 10000,
          description: 'The question to answer about the page. Maximum 10,000 characters.',
        }),
      },
      {
        title: 'Question',
        description:
          'Ask a natural-language question about the page. Returns the answer in the response `answer` field.',
      },
    ),
    t.Object(
      {
        type: t.Literal('highlights'),
        query: t.String({
          maxLength: 10000,
          description:
            'The text-selection query to run against the page. Maximum 10,000 characters.',
        }),
      },
      {
        title: 'Highlights',
        description:
          'Find relevant source text from the page. Returns the selected text in the response `highlights` field.',
      },
    ),
  ]),
  {
    description:
      "Output formats to include in the response. You can specify one or more formats, either as strings (e.g., `'markdown'`) or as objects with additional options (e.g., `{ type: 'json', schema: {...} }`). Some formats require specific options to be set. Example: `['markdown', { type: 'json', schema: {...} }]`.",
    default: ['markdown'],
  },
)

export const RedactPIIEntitySchema = t.UnionEnum(
  ['PERSON', 'EMAIL', 'PHONE', 'LOCATION', 'FINANCIAL', 'SECRET'],
  {
    description: 'Public PII entity buckets supported by Firecrawl redaction.',
    default: undefined,
  },
)

export const RedactPIIOptionsSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['accurate', 'aggressive', 'fast'], {
        description:
          'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
        default: 'accurate',
      }),
    ),
    entities: t.Optional(
      t.Array(RedactPIIEntitySchema, {
        description:
          'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
      }),
    ),
    replaceStyle: t.Optional(
      t.UnionEnum(['tag', 'mask', 'remove'], {
        description:
          '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
        default: 'tag',
      }),
    ),
  },
  { additionalProperties: false, description: 'Tuning options for PII redaction.' },
)

export const ThreatProtectionOverrideSchema = t.Object(
  {
    mode: t.Optional(
      t.UnionEnum(['off', 'normal'], {
        description:
          'URL scanning mode for this request. `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
        default: undefined,
      }),
    ),
    riskScoreThreshold: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 100,
        example: 75,
        description:
          'Normalized risk score (0–100) at or above which a classifier verdict blocks the URL. Lower is stricter.',
      }),
    ),
    blacklist: t.Optional(
      t.Array(t.String(), {
        maxItems: 1000,
        description:
          'Domains to always block, as plain domains (`example.com`) or wildcard globs (`*.example.com`). No protocol, path, or port.',
      }),
    ),
    whitelist: t.Optional(
      t.Array(t.String(), {
        maxItems: 1000,
        description:
          'Domains to always allow, as plain domains or wildcard globs. Wins over every other rule.',
      }),
    ),
    blockedTlds: t.Optional(
      t.Array(t.String(), {
        maxItems: 1000,
        description:
          'Top-level domains to block outright, lowercase without the leading dot (e.g. `zip`).',
      }),
    ),
    failurePolicy: t.Optional(
      t.UnionEnum(['open', 'closed'], {
        description:
          "What to do when the classifier can't be reached: `closed` blocks the request, `open` allows it.",
        default: undefined,
      }),
    ),
  },
  {
    title: 'Threat Protection Override',
    description:
      "Per-request [Threat Protection](https://docs.firecrawl.dev/features/threat-protection) override. Fields you provide replace the corresponding fields of your organization's policy for this request only; omitted fields keep their organization-level values. Requires Threat Protection to be enabled for your team (enterprise feature) — otherwise the request is rejected with a 403. If your organization has disabled request overrides, any request that includes this object is rejected with a 403. If Threat Protection is enforced for your team, `mode` may not be set to `off`.",
  },
)

export const ScrapeOptionsSchema = t.Object({
  formats: t.Optional(FormatsSchema),
  onlyMainContent: t.Optional(
    t.Boolean({
      description:
        'Only return the main content of the page excluding headers, navs, footers, etc. This is a deterministic HTML-level filter applied before markdown is generated; no LLM is involved.',
      default: true,
    }),
  ),
  onlyCleanContent: t.Optional(
    t.Boolean({
      description:
        "Beta. Run an additional LLM-based pass over the generated markdown to remove residual boilerplate that `onlyMainContent` can miss (cookie banners, ad blocks, social share widgets, breadcrumbs, newsletter signups, comment sections, related-article lists). Headings, lists, tables, code blocks, image references, and inline links are preserved. Can be combined with `onlyMainContent` (the most common setup) or used on its own. Skipped with a warning when the markdown exceeds the cleaning model's output token limit (the original markdown is preserved). Not supported on zero-data-retention requests.",
      default: false,
    }),
  ),
  includeTags: t.Optional(t.Array(t.String(), { description: 'Tags to include in the output.' })),
  excludeTags: t.Optional(t.Array(t.String(), { description: 'Tags to exclude from the output.' })),
  maxAge: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Returns a cached version of the page if it is younger than this age in milliseconds. If a cached version of the page is older than this value, the page will be scraped. If you do not need extremely fresh data, enabling this can speed up your scrapes by 500%. Defaults to 2 days.',
      default: 172800000,
    }),
  ),
  minAge: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'When set, the request only checks the cache and never triggers a fresh scrape. The value is in milliseconds and specifies the minimum age the cached data must be. If matching cached data exists, it is returned instantly. If no cached data is found, a 404 with error code SCRAPE_NO_CACHED_DATA is returned. Set to 1 to accept any cached data regardless of age.',
    }),
  ),
  headers: t.Optional(
    t.Object(
      {},
      {
        description:
          'Headers to send with the request. Can be used to send cookies, user-agent, etc.',
      },
    ),
  ),
  waitFor: t.Optional(
    t.Integer({
      maximum: 60000,
      description:
        "Specify a delay in milliseconds before fetching the content, allowing the page sufficient time to load. This waiting time is in addition to Firecrawl's smart wait feature.",
      default: 0,
    }),
  ),
  mobile: t.Optional(
    t.Boolean({
      description:
        'Set to true if you want to emulate scraping from a mobile device. Useful for testing responsive pages and taking mobile screenshots.',
      default: false,
    }),
  ),
  skipTlsVerification: t.Optional(
    t.Boolean({
      description: 'Skip TLS certificate verification when making requests.',
      default: true,
    }),
  ),
  timeout: t.Optional(
    t.Integer({
      minimum: 1000,
      maximum: 300000,
      description:
        'Timeout in milliseconds for the request. Minimum is 1000 (1 second). Default is 60000 (60 seconds). Maximum is 300000 (300 seconds).',
      default: 60000,
    }),
  ),
  parsers: t.Optional(
    t.Array(
      t.Union([
        t.UnionEnum(['pdf', 'image'], {
          title: 'Parser name',
          description:
            'Shorthand for a parser object with default options. `"pdf"` is the same as `{ "type": "pdf" }`.',
          default: undefined,
        }),
        t.Object(
          {
            type: t.Literal('pdf'),
            mode: t.Optional(
              t.UnionEnum(['fast', 'auto', 'ocr'], {
                description:
                  'PDF parsing mode. "fast": text-based extraction only (embedded text, fastest). "auto" (default): attempts fast extraction first, falls back to OCR if needed. "ocr": forces OCR parsing on every page.',
                default: 'auto',
              }),
            ),
            maxPages: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 10000,
                description:
                  'Maximum number of pages to parse from the PDF. Must be a positive integer up to 10000.',
              }),
            ),
            pages: t.Optional(
              t.Boolean({
                description:
                  'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                default: false,
              }),
            ),
            blocks: t.Optional(
              t.Boolean({
                description:
                  'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                default: false,
              }),
            ),
            pageMarkers: t.Optional(
              t.Boolean({
                description:
                  'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                default: false,
              }),
            ),
          },
          { additionalProperties: false, title: 'PDF' },
        ),
        t.Object(
          { type: t.Literal('image') },
          {
            additionalProperties: false,
            title: 'Image',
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
  actions: t.Optional(
    t.Array(
      t.Union([
        t.Union(
          [
            t.Object(
              {
                type: t.Literal('wait', {
                  description: 'Wait for a specified amount of milliseconds',
                }),
                milliseconds: t.Integer({
                  minimum: 1,
                  maximum: 9007199254740991,
                  description: 'Number of milliseconds to wait',
                }),
              },
              { additionalProperties: false, title: 'Wait by Duration' },
            ),
            t.Object(
              {
                type: t.Literal('wait', { description: 'Wait for a specific element to appear' }),
                selector: t.String({
                  example: '#my-element',
                  description: 'CSS selector to wait for',
                }),
              },
              { additionalProperties: false, title: 'Wait for Element' },
            ),
          ],
          { title: 'Wait' },
        ),
        t.Object(
          {
            type: t.Literal('screenshot', {
              description:
                "Take a screenshot. The links will be in the response's `actions.screenshots` array.",
            }),
            fullPage: t.Optional(
              t.Boolean({
                description:
                  'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
                default: false,
              }),
            ),
            quality: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
              }),
            ),
            viewport: t.Optional(
              t.Object({
                width: t.Integer({
                  maximum: 9007199254740991,
                  description: 'The width of the viewport in pixels',
                }),
                height: t.Integer({
                  maximum: 9007199254740991,
                  description: 'The height of the viewport in pixels',
                }),
              }),
            ),
          },
          { title: 'Screenshot' },
        ),
        t.Object(
          {
            type: t.Literal('click', { description: 'Click on an element' }),
            selector: t.String({
              example: '#load-more-button',
              description: 'Query selector to find the element by',
            }),
            all: t.Optional(
              t.Boolean({
                description:
                  'Clicks all elements matched by the selector, not just the first one. Does not throw an error if no elements match the selector.',
                default: false,
              }),
            ),
          },
          { title: 'Click' },
        ),
        t.Object(
          {
            type: t.Literal('write', {
              description:
                "Write text into an input field, text area, or contenteditable element. Note: You must first focus the element using a 'click' action before writing. The text will be typed character by character to simulate keyboard input.",
            }),
            text: t.String({ example: 'Hello, world!', description: 'Text to type' }),
          },
          { title: 'Write text' },
        ),
        t.Object(
          {
            type: t.Literal('press', { description: 'Press a key on the page' }),
            key: t.String({ example: 'Enter', description: 'Key to press' }),
          },
          {
            title: 'Press a key',
            description:
              'Press a key on the page. See https://asawicki.info/nosense/doc/devices/keyboard/key_codes.html for key codes.',
          },
        ),
        t.Object(
          {
            type: t.Literal('scroll', { description: 'Scroll the page or a specific element' }),
            direction: t.Optional(
              t.UnionEnum(['up', 'down'], { description: 'Direction to scroll', default: 'down' }),
            ),
            selector: t.Optional(
              t.String({
                example: '#my-element',
                description: 'Query selector for the element to scroll',
              }),
            ),
          },
          { title: 'Scroll' },
        ),
        t.Object(
          {
            type: t.Literal('scrape', {
              description: 'Scrape the current page content, returns the url and the html.',
            }),
          },
          { title: 'Scrape' },
        ),
        t.Object(
          {
            type: t.Literal('executeJavascript', {
              description: 'Execute JavaScript code on the page',
            }),
            script: t.String({
              example: "document.querySelector('.button').click();",
              description: 'JavaScript code to execute',
            }),
          },
          { title: 'Execute JavaScript' },
        ),
        t.Object(
          {
            type: t.Literal('pdf', {
              description:
                'Generate a PDF of the current page. The PDF will be returned in the `actions.pdfs` array of the response.',
            }),
            format: t.Optional(
              t.UnionEnum(
                ['A0', 'A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'Letter', 'Legal', 'Tabloid', 'Ledger'],
                { description: 'The page size of the resulting PDF', default: 'Letter' },
              ),
            ),
            landscape: t.Optional(
              t.Boolean({
                description: 'Whether to generate the PDF in landscape orientation',
                default: false,
              }),
            ),
            scale: t.Optional(
              t.Number({ description: 'The scale multiplier of the resulting PDF', default: 1 }),
            ),
          },
          { title: 'Generate PDF' },
        ),
      ]),
      { description: 'Actions to perform on the page before grabbing the content' },
    ),
  ),
  location: t.Optional(
    t.Object(
      {
        country: t.Optional(
          t.String({
            pattern: '^[A-Z]{2}$',
            description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')",
            default: 'US',
          }),
        ),
        languages: t.Optional(
          t.Array(t.String({ example: 'en-US' }), {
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
  removeBase64Images: t.Optional(
    t.Boolean({
      description:
        "Removes all base 64 images from the markdown output, which may be overwhelmingly long. This does not affect html or rawHtml formats. The image's alt text remains in the output, but the URL is replaced with a placeholder.",
      default: true,
    }),
  ),
  blockAds: t.Optional(
    t.Boolean({ description: 'Enables ad-blocking and cookie popup blocking.', default: true }),
  ),
  proxy: t.Optional(
    t.UnionEnum(['basic', 'enhanced', 'auto'], {
      description:
        'Specifies the type of proxy to use.\n\n - **basic**: Proxies for scraping sites with none to basic anti-bot solutions. Fast and usually works.\n - **enhanced**: Enhanced proxies for scraping sites with advanced anti-bot solutions. Slower, but more reliable on certain sites. Billed at the same credit cost as basic.\n - **auto**: Firecrawl will automatically retry scraping with enhanced proxies if the basic proxy fails. Enhanced proxies carry no credit surcharge, so either way only the regular cost is billed.',
      default: 'auto',
    }),
  ),
  storeInCache: t.Optional(
    t.Boolean({
      description:
        'If true, the page will be stored in the Firecrawl index and cache. Setting this to false is useful if your scraping activity may have data protection concerns. Using some parameters associated with sensitive scraping (e.g. actions, headers) will force this parameter to be false.',
      default: true,
    }),
  ),
  lockdown: t.Optional(
    t.Boolean({
      description:
        "If true, serves the request from Firecrawl's cache only and never makes an outbound request to the target URL. Designed for compliance-constrained or air-gapped environments where the scrape request itself could leak sensitive information. On cache miss, returns a 404 with error code SCRAPE_LOCKDOWN_CACHE_MISS (the URL is never logged on miss). Lockdown requests are treated as zero data retention. Default maxAge is extended to 2 years so existing cached pages remain eligible. Billed at 5 credits on hit, 1 credit on cache miss.",
      default: false,
    }),
  ),
  checkPromptInjection: t.Optional(
    t.Boolean({
      description:
        'When enabled, scans the page content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. Works with any format except rawBase64. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the scrape continues with a warning and the check is not billed.',
      default: false,
    }),
  ),
  redactPII: t.Optional(
    t.Union([t.Boolean(), RedactPIIOptionsSchema], {
      description:
        'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
      default: false,
    }),
  ),
  profile: t.Optional(
    t.Object(
      {
        name: t.String({
          minLength: 1,
          maxLength: 128,
          description:
            'A name for the profile. Scrapes with the same name share browser state (cookies, localStorage, sessions).',
        }),
        saveChanges: t.Optional(
          t.Boolean({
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
  threatProtection: t.Optional(ThreatProtectionOverrideSchema),
  auditMetadata: t.Optional(AuditMetadataSchema),
})

export const MonitorTargetSchema = t.Union([
  t.Object(
    {
      id: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Optional stable ID for this target. Generated if omitted.',
        }),
      ),
      type: t.Literal('scrape'),
      urls: t.Array(t.String({ format: 'uri' }), { minItems: 1 }),
      scrapeOptions: t.Optional(ScrapeOptionsSchema),
    },
    { title: 'Scrape target' },
  ),
  t.Object(
    {
      id: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Optional stable ID for this target. Generated if omitted.',
        }),
      ),
      type: t.Literal('crawl'),
      url: t.String({ format: 'uri' }),
      crawlOptions: t.Optional(
        t.Object(
          {},
          {
            description:
              'Crawl options such as `limit`, `maxDepth`, `includePaths`, and `excludePaths`.',
          },
        ),
      ),
      scrapeOptions: t.Optional(ScrapeOptionsSchema),
    },
    { title: 'Crawl target' },
  ),
  t.Object(
    {
      id: t.Optional(
        t.String({
          format: 'uuid',
          description: 'Optional stable ID for this target. Generated if omitted.',
        }),
      ),
      type: t.Literal('search'),
      queries: t.Array(t.String({ minLength: 1, maxLength: 256 }), {
        minItems: 1,
        maxItems: 12,
        description: 'Search queries to run on each check (1-12).',
      }),
      searchWindow: t.Optional(
        t.UnionEnum(['5m', '15m', '1h', '6h', '24h', '7d'], {
          description: 'Recency filter — only consider results published within this window.',
          default: '24h',
        }),
      ),
      maxResults: t.Optional(
        t.Integer({
          minimum: 1,
          maximum: 50,
          description:
            'Total results to evaluate per check, merged and deduped across all queries (a combined cap, not per-query).',
          default: 10,
        }),
      ),
      includeDomains: t.Optional(
        t.Array(t.String(), {
          maxItems: 50,
          description: 'Optional. Restrict results to these domains.',
        }),
      ),
      excludeDomains: t.Optional(
        t.Array(t.String(), {
          maxItems: 50,
          description: 'Optional. Drop results from these domains.',
        }),
      ),
    },
    {
      title: 'Search target',
      description:
        "Runs web search queries on each check and alerts on new results that match the monitor's goal. Requires a non-empty top-level `goal` on the monitor unless `judgeEnabled` is `false`.",
    },
  ),
])

export const MonitorCreateRequestSchema = t.Object({
  name: t.String({ maxLength: 256 }),
  schedule: MonitorScheduleSchema,
  webhook: t.Optional(MonitorWebhookSchema),
  notification: t.Optional(MonitorNotificationSchema),
  targets: t.Array(MonitorTargetSchema, { minItems: 1, maxItems: 50 }),
  retentionDays: t.Optional(t.Integer({ minimum: 1, maximum: 365, default: 30 })),
  goal: t.Optional(
    t.Union([
      t.String({
        maxLength: 2000,
        description:
          'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
      }),
      t.Null(),
    ]),
  ),
  judgeEnabled: t.Optional(
    t.Boolean({
      description:
        'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
    }),
  ),
})

export const MonitorUpdateRequestSchema = t.Object(
  {
    name: t.Optional(t.String({ maxLength: 256 })),
    schedule: t.Optional(MonitorScheduleSchema),
    webhook: t.Optional(MonitorWebhookSchema),
    notification: t.Optional(MonitorNotificationSchema),
    targets: t.Optional(t.Array(MonitorTargetSchema, { minItems: 1, maxItems: 50 })),
    retentionDays: t.Optional(t.Integer({ minimum: 1, maximum: 365 })),
    goal: t.Optional(
      t.Union([
        t.String({
          maxLength: 2000,
          description:
            'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
        }),
        t.Null(),
      ]),
    ),
    judgeEnabled: t.Optional(
      t.Boolean({
        description:
          'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
      }),
    ),
    status: t.Optional(t.UnionEnum(['active', 'paused'], { default: undefined })),
  },
  { description: 'Partial monitor update payload. Include at least one field.' },
)

export const MonitorSummarySchema = t.Object({
  totalPages: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  same: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  changed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  new: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  removed: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  error: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const MonitorSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  name: t.Optional(t.String()),
  status: t.Optional(t.UnionEnum(['active', 'paused', 'deleted'], { default: undefined })),
  schedule: t.Optional(
    t.Object({ cron: t.Optional(t.String()), timezone: t.Optional(t.String()) }),
  ),
  nextRunAt: t.Optional(t.Union([t.Date(), t.Null()])),
  lastRunAt: t.Optional(t.Union([t.Date(), t.Null()])),
  currentCheckId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  targets: t.Optional(t.Array(MonitorTargetSchema)),
  webhook: t.Optional(MonitorWebhookSchema),
  notification: t.Optional(MonitorNotificationSchema),
  retentionDays: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  estimatedCreditsPerMonth: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Upper-bound monthly credit estimate. When judging is enabled, actual usage may be lower because judge credits are only charged for changed pages that are judged.',
      }),
      t.Null(),
    ]),
  ),
  lastCheckSummary: t.Optional(MonitorSummarySchema),
  goal: t.Optional(t.Union([t.String(), t.Null()])),
  judgeEnabled: t.Optional(t.Boolean()),
  createdAt: t.Optional(t.Date()),
  updatedAt: t.Optional(t.Date()),
})

export const MonitorCheckSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  monitorId: t.Optional(t.String({ format: 'uuid' })),
  status: t.Optional(
    t.UnionEnum(
      [
        'queued',
        'running',
        'completed',
        'failed',
        'partial',
        'skipped_overlap',
        'skipped_no_credits',
      ],
      { default: undefined },
    ),
  ),
  trigger: t.Optional(t.UnionEnum(['scheduled', 'manual'], { default: undefined })),
  scheduledFor: t.Optional(t.Union([t.Date(), t.Null()])),
  startedAt: t.Optional(t.Union([t.Date(), t.Null()])),
  finishedAt: t.Optional(t.Union([t.Date(), t.Null()])),
  estimatedCredits: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Upper-bound credits reserved for this check before Firecrawl knows how many pages changed and require judging.',
      }),
      t.Null(),
    ]),
  ),
  reservedCredits: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  actualCredits: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Final credits charged for this check after scrapes, crawls, and any changed-page judge calls complete.',
      }),
      t.Null(),
    ]),
  ),
  billingStatus: t.Optional(t.String()),
  summary: t.Optional(MonitorSummarySchema),
  targetResults: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
  notificationStatus: t.Optional(t.Union([t.Object({}), t.Null()])),
  error: t.Optional(t.Union([t.String(), t.Null()])),
  createdAt: t.Optional(t.Date()),
  updatedAt: t.Optional(t.Date()),
})

export const MonitorPageJudgmentSchema = t.Union([
  t.Object({
    meaningful: t.Optional(
      t.Boolean({ description: 'Whether the changed page is meaningful for the monitor goal.' }),
    ),
    confidence: t.Optional(t.UnionEnum(['high', 'medium', 'low'], { default: undefined })),
    reason: t.Optional(t.String()),
    meaningfulChanges: t.Optional(
      t.Array(
        t.Object({
          type: t.Optional(t.UnionEnum(['added', 'removed', 'changed'], { default: undefined })),
          before: t.Optional(t.Union([t.String(), t.Null()])),
          after: t.Optional(t.Union([t.String(), t.Null()])),
          reason: t.Optional(t.String()),
        }),
        { description: 'Goal-relevant changes selected by the judge from the page diff.' },
      ),
    ),
  }),
  t.Null(),
])

export const MonitorCheckPageSchema = t.Object({
  id: t.Optional(t.String({ format: 'uuid' })),
  targetId: t.Optional(t.String()),
  url: t.Optional(t.String({ format: 'uri' })),
  status: t.Optional(
    t.UnionEnum(['same', 'new', 'changed', 'removed', 'error'], { default: undefined }),
  ),
  previousScrapeId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  currentScrapeId: t.Optional(t.Union([t.String({ format: 'uuid' }), t.Null()])),
  statusCode: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  error: t.Optional(t.Union([t.String(), t.Null()])),
  metadata: t.Optional(
    t.Union([
      t.Object(
        {},
        {
          description:
            'Extra per-page metadata. For search monitors this includes `searchStatus`, the finer-grained search disposition behind the top-level `status`: `alert` (maps to `new`), `already_seen`, `watching`, `ignored` (all map to `same`), or `skipped` (maps to `error`).',
        },
      ),
      t.Null(),
    ]),
  ),
  judgment: t.Optional(MonitorPageJudgmentSchema),
  diff: t.Optional(
    t.Union([
      t.Object(
        {
          text: t.Optional(
            t.String({
              description:
                'Unified markdown diff. Present on markdown-only and mixed-mode monitors.',
            }),
          ),
          json: t.Optional(
            t.Object(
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
      t.Null(),
    ]),
  ),
  snapshot: t.Optional(
    t.Union([
      t.Object(
        {
          json: t.Optional(
            t.Object(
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
      t.Null(),
    ]),
  ),
  createdAt: t.Optional(t.Date()),
})

export const MonitorResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  data: t.Optional(MonitorSchema),
})

export const MonitorListResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  data: t.Optional(t.Array(MonitorSchema)),
})

export const MonitorRunResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  id: t.Optional(t.String({ format: 'uuid' })),
  data: t.Optional(MonitorCheckSchema),
})

export const MonitorCheckListResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  data: t.Optional(t.Array(MonitorCheckSchema)),
})

export const MonitorCheckDetailResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  next: t.Optional(
    t.Union([
      t.String({
        description: 'URL to fetch the next page of monitor check page results, if any.',
      }),
      t.Null(),
    ]),
  ),
  data: t.Optional(
    t.Intersect([
      MonitorCheckSchema,
      t.Object({
        pages: t.Optional(t.Array(MonitorCheckPageSchema)),
        next: t.Optional(
          t.Union([
            t.String({
              description: 'URL to fetch the next page of monitor check page results, if any.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ]),
  ),
})

export const ParseFormatsSchema = t.Array(
  t.Union([
    t.Object({ type: t.Literal('markdown') }, { title: 'Markdown' }),
    t.Object({ type: t.Literal('summary') }, { title: 'Summary' }),
    t.Object({ type: t.Literal('html') }, { title: 'HTML' }),
    t.Object({ type: t.Literal('rawHtml') }, { title: 'Raw HTML' }),
    t.Object({ type: t.Literal('links') }, { title: 'Links' }),
    t.Object({ type: t.Literal('images') }, { title: 'Images' }),
    t.Object(
      {
        type: t.Literal('json'),
        schema: t.Optional(
          t.Object(
            {},
            {
              description:
                'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
            },
          ),
        ),
        prompt: t.Optional(t.String({ description: 'The prompt to use for the JSON output' })),
      },
      { title: 'JSON' },
    ),
  ]),
  {
    description:
      'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
    default: ['markdown'],
  },
)

export const ParseOptionsSchema = t.Object(
  {
    formats: t.Optional(ParseFormatsSchema),
    onlyMainContent: t.Optional(
      t.Boolean({
        description:
          'Only return the main content of the page excluding headers, navs, footers, etc.',
        default: true,
      }),
    ),
    includeTags: t.Optional(t.Array(t.String(), { description: 'Tags to include in the output.' })),
    excludeTags: t.Optional(
      t.Array(t.String(), { description: 'Tags to exclude from the output.' }),
    ),
    headers: t.Optional(
      t.Object(
        {},
        { description: 'Headers to send when additional network requests are required.' },
      ),
    ),
    timeout: t.Optional(
      t.Integer({
        maximum: 300000,
        description:
          'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
        default: 30000,
      }),
    ),
    parsers: t.Optional(
      t.Array(
        t.Object(
          {
            type: t.Literal('pdf'),
            mode: t.Optional(
              t.UnionEnum(['fast', 'auto', 'ocr'], {
                description:
                  'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
                default: 'auto',
              }),
            ),
            maxPages: t.Optional(
              t.Integer({
                minimum: 1,
                maximum: 10000,
                description: 'Maximum number of pages to parse from the PDF.',
              }),
            ),
            pages: t.Optional(
              t.Boolean({
                description:
                  'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                default: false,
              }),
            ),
            blocks: t.Optional(
              t.Boolean({
                description:
                  'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                default: false,
              }),
            ),
            pageMarkers: t.Optional(
              t.Boolean({
                description:
                  'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                default: false,
              }),
            ),
          },
          { additionalProperties: false },
        ),
        {
          description: 'Controls file parser behavior when relevant (for example PDF parser mode).',
          default: ['pdf'],
        },
      ),
    ),
    skipTlsVerification: t.Optional(
      t.Boolean({
        description: 'Skip TLS certificate verification when making requests.',
        default: true,
      }),
    ),
    removeBase64Images: t.Optional(
      t.Boolean({
        description: 'Remove base64-encoded images from output and keep alt text placeholders.',
        default: true,
      }),
    ),
    blockAds: t.Optional(
      t.Boolean({ description: 'Enable ad and cookie popup blocking.', default: true }),
    ),
    checkPromptInjection: t.Optional(
      t.Boolean({
        description:
          'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
        default: false,
      }),
    ),
    redactPII: t.Optional(
      t.Union([t.Boolean(), RedactPIIOptionsSchema], {
        description:
          'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
        default: false,
      }),
    ),
    proxy: t.Optional(
      t.UnionEnum(['basic', 'auto'], {
        description: 'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
        default: undefined,
      }),
    ),
    origin: t.Optional(
      t.String({ description: 'Origin identifier for analytics and logging.', default: 'api' }),
    ),
    integration: t.Optional(
      t.Union([t.String({ description: 'Optional integration identifier.' }), t.Null()]),
    ),
    auditMetadata: t.Optional(AuditMetadataSchema),
    zeroDataRetention: t.Optional(
      t.Boolean({
        description:
          'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
        default: false,
      }),
    ),
  },
  { description: 'Optional parse options sent as JSON in the multipart `options` field.' },
)

export const DiscoveredToolSchema = t.Object(
  {
    id: t.Optional(
      t.String({
        description:
          "The tool's identifier, formatted as `provider/capability`. Omitted when `toolDetail` is `compact`.",
      }),
    ),
    provider: t.String({ description: 'The catalogued provider.' }),
    capability: t.String({ description: 'The provider-relative capability.' }),
    name: t.Optional(
      t.String({
        description: 'Human-readable name of the tool. Omitted when `toolDetail` is `compact`.',
      }),
    ),
    description: t.String({ description: 'Human-readable description of what the tool does.' }),
    creditsCost: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Credits charged per execution of this tool. Omitted when `toolDetail` is `compact`.',
      }),
    ),
    perRecord: t.Optional(
      t.Boolean({
        description:
          'Whether `creditsCost` is charged per record returned rather than per call. Omitted when `toolDetail` is `compact`.',
      }),
    ),
    options: t.Optional(
      t.Array(
        t.Object({
          name: t.Optional(t.String({ description: 'The option name.' })),
          type: t.Optional(t.String({ description: "The option's data type." })),
        }),
        {
          description:
            "The capability's accepted options. Present only when `toolDetail` is `full`.",
        },
      ),
    ),
    response: t.Optional(
      t.Object(
        {
          about: t.Optional(
            t.String({ description: 'Human-readable description of the response payload.' }),
          ),
          key: t.Optional(
            t.String({
              description: 'The key under which the primary payload is returned, when applicable.',
            }),
          ),
          fields: t.Optional(
            t.Array(t.Object({}), { description: "The response's documented fields." }),
          ),
        },
        {
          description:
            "Description of the shape of a successful response's `data`. Present only when `toolDetail` is `full`.",
        },
      ),
    ),
    matchedBy: t.Optional(
      t.Array(t.UnionEnum(['semantic', 'domain'], { default: undefined }), {
        description: 'Why this tool was surfaced. Omitted when `toolDetail` is `compact`.',
      }),
    ),
    matchedUrls: t.Optional(
      t.Array(t.String(), {
        description:
          'URLs whose domain matched this tool, when matched by domain. Omitted when `toolDetail` is `compact`.',
      }),
    ),
  },
  {
    description:
      'A catalogued provider tool discovered via Alexandria, semantic search, or domain matching. The `toolDetail` request parameter sets which fields appear: `compact` returns only `provider`, `capability`, and `description`; `summary` adds the other fields except `options` and `response`; `full` also adds `options`, `response`, and `examples`.',
  },
)

export const ScrapeResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  data: t.Optional(
    t.Object({
      markdown: t.Optional(t.String()),
      pages: t.Optional(
        t.Union([
          t.Array(
            t.Object({
              pageNumber: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: '1-based physical PDF page number.',
                }),
              ),
              markdown: t.Optional(t.String()),
            }),
            {
              description:
                'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
            },
          ),
          t.Null(),
        ]),
      ),
      blocks: t.Optional(
        t.Union([
          t.Array(
            t.Object({
              pageNumber: t.Optional(
                t.Integer({
                  maximum: 9007199254740991,
                  description: '1-based physical PDF page number.',
                }),
              ),
              width: t.Optional(
                t.Union([
                  t.Number({
                    description:
                      'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                  }),
                  t.Null(),
                ]),
              ),
              height: t.Optional(
                t.Union([
                  t.Number({
                    description: 'Page render height in px. Null for pages that never rendered.',
                  }),
                  t.Null(),
                ]),
              ),
              status: t.Optional(
                t.String({ description: 'Page-level rollup: ok | partial | failed.' }),
              ),
              items: t.Optional(
                t.Array(
                  t.Object({
                    id: t.Optional(
                      t.String({
                        description: 'Stable within a response: p<page>.b<index in reading order>.',
                      }),
                    ),
                    type: t.Optional(
                      t.String({
                        description:
                          'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                      }),
                    ),
                    label: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            'Raw layout-model label, passthrough for forward compatibility.',
                        }),
                        t.Null(),
                      ]),
                    ),
                    bbox: t.Optional(
                      t.Union([
                        t.Array(t.Number(), {
                          minItems: 4,
                          maxItems: 4,
                          description:
                            '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                        }),
                        t.Null(),
                      ]),
                    ),
                    content: t.Optional(
                      t.String({
                        description:
                          'Markdown fragment this block contributed to the document markdown.',
                      }),
                    ),
                    markdownSpan: t.Optional(
                      t.Union([
                        t.Array(t.Integer({ maximum: 9007199254740991 }), {
                          minItems: 2,
                          maxItems: 2,
                          description:
                            "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                        }),
                        t.Null(),
                      ]),
                    ),
                    readingOrder: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                    source: t.Optional(
                      t.Union([
                        t.String({
                          description:
                            'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                        }),
                        t.Null(),
                      ]),
                    ),
                    confidence: t.Optional(
                      t.Object({
                        layout: t.Optional(
                          t.Union([
                            t.Number({
                              description:
                                'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                            }),
                            t.Null(),
                          ]),
                        ),
                        ocr: t.Optional(
                          t.Union([
                            t.Number({
                              description:
                                'Text confidence when the source path provides one; null otherwise.',
                            }),
                            t.Null(),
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
          t.Null(),
        ]),
      ),
      summary: t.Optional(
        t.Union([
          t.String({ description: 'Summary of the page if `summary` is in `formats`' }),
          t.Null(),
        ]),
      ),
      html: t.Optional(
        t.Union([
          t.String({
            description:
              'Cleaned HTML of the page if `html` is in `formats`. Removes `<script>`, `<style>`, `<noscript>`, `<meta>`, and `<head>` tags; converts relative URLs to absolute; resolves responsive image `srcset` to the largest version. Respects `onlyMainContent`, `includeTags`, and `excludeTags` filters.',
          }),
          t.Null(),
        ]),
      ),
      rawHtml: t.Optional(
        t.Union([
          t.String({
            description:
              'The exact, unmodified HTML as received from the page if `rawHtml` is in `formats`. No cleaning or filtering is applied.',
          }),
          t.Null(),
        ]),
      ),
      rawBase64: t.Optional(
        t.Union([
          t.String({
            description:
              'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
          }),
          t.Null(),
        ]),
      ),
      screenshot: t.Optional(
        t.Union([
          t.String({
            description:
              'Screenshot of the page if `screenshot` is in `formats`. Screenshots expire after 24 hours and can no longer be downloaded.',
          }),
          t.Null(),
        ]),
      ),
      audio: t.Optional(
        t.Union([
          t.String({
            description:
              'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
          }),
          t.Null(),
        ]),
      ),
      video: t.Optional(
        t.Union([
          t.String({
            description:
              'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
          }),
          t.Null(),
        ]),
      ),
      answer: t.Optional(
        t.Union([
          t.String({
            description:
              'Natural-language answer to the question supplied via the `question` format. Only present if a `question` format object was included in `formats`.',
          }),
          t.Null(),
        ]),
      ),
      highlights: t.Optional(
        t.Union([
          t.String({
            description:
              'Relevant source text selected by the `highlights` format. Only present if a `highlights` format object was included in `formats`.',
          }),
          t.Null(),
        ]),
      ),
      links: t.Optional(
        t.Array(t.String(), {
          description: 'List of links on the page if `links` is in `formats`',
        }),
      ),
      attributes: t.Optional(
        t.Array(
          t.Object({
            selector: t.Optional(t.String()),
            attribute: t.Optional(t.String()),
            values: t.Optional(t.Array(t.String())),
          }),
          {
            description:
              'Attribute values extracted by the `attributes` format. Only present if an `attributes` format object was included in `formats`.',
          },
        ),
      ),
      actions: t.Optional(
        t.Union([
          t.Object(
            {
              screenshots: t.Optional(
                t.Array(t.String({ format: 'url' }), {
                  description:
                    'Screenshot URLs, in the same order as the screenshot actions provided.',
                }),
              ),
              scrapes: t.Optional(
                t.Array(t.Object({ url: t.Optional(t.String()), html: t.Optional(t.String()) }), {
                  description: 'Scrape contents, in the same order as the scrape actions provided.',
                }),
              ),
              javascriptReturns: t.Optional(
                t.Array(
                  t.Object({ type: t.Optional(t.String()), value: t.Optional(t.Unknown()) }),
                  {
                    description:
                      'JavaScript return values, in the same order as the executeJavascript actions provided.',
                  },
                ),
              ),
              pdfs: t.Optional(
                t.Array(t.String(), {
                  description: 'PDFs generated, in the same order as the pdf actions provided.',
                }),
              ),
            },
            {
              description:
                'Results of the actions specified in the `actions` parameter. Only present if the `actions` parameter was provided in the request',
            },
          ),
          t.Null(),
        ]),
      ),
      metadata: t.Optional(
        t.Object({
          title: t.Optional(
            t.Union([t.String(), t.Array(t.String())], {
              description: 'Title extracted from the page, can be a string or array of strings',
            }),
          ),
          description: t.Optional(
            t.Union([t.String(), t.Array(t.String())], {
              description:
                'Description extracted from the page, can be a string or array of strings',
            }),
          ),
          language: t.Optional(
            t.Union([
              t.Union([t.String(), t.Array(t.String())], {
                description:
                  'Language extracted from the page, can be a string or array of strings',
              }),
              t.Null(),
            ]),
          ),
          sourceURL: t.Optional(
            t.String({
              format: 'uri',
              description:
                "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
            }),
          ),
          url: t.Optional(
            t.String({
              format: 'uri',
              description: 'The final URL of the page after all redirects have been followed.',
            }),
          ),
          keywords: t.Optional(
            t.Union([t.String(), t.Array(t.String())], {
              description: 'Keywords extracted from the page, can be a string or array of strings',
            }),
          ),
          ogLocaleAlternate: t.Optional(
            t.Array(t.String(), { description: 'Alternative locales for the page' }),
          ),
          '<any other metadata> ': t.Optional(
            t.Union([t.String(), t.Array(t.String())], {
              description:
                'Other metadata extracted from HTML, can be a string or array of strings',
            }),
          ),
          statusCode: t.Optional(
            t.Integer({ maximum: 9007199254740991, description: 'The status code of the page' }),
          ),
          numPages: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
            }),
          ),
          totalPages: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description:
                "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
            }),
          ),
          contentType: t.Optional(
            t.String({
              description:
                'The content type (MIME type) of the page, e.g. text/html, application/pdf',
            }),
          ),
          error: t.Optional(
            t.Union([t.String({ description: 'The error message of the page' }), t.Null()]),
          ),
          concurrencyLimited: t.Optional(
            t.Boolean({
              description: 'Whether this scrape was throttled due to team concurrency limits',
            }),
          ),
          concurrencyQueueDurationMs: t.Optional(
            t.Number({
              description:
                'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
            }),
          ),
          provider: t.Optional(
            t.Object(
              {
                id: t.Optional(t.String({ description: 'The provider that returned the data.' })),
                creditsCost: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: 'What that access cost, in credits.',
                  }),
                ),
                steps: t.Optional(
                  t.Array(
                    t.Object({
                      provider: t.Optional(t.String()),
                      status: t.Optional(
                        t.UnionEnum(['matched', 'not_found', 'error'], { default: undefined }),
                      ),
                      creditsCost: t.Optional(t.Integer({ maximum: 9007199254740991 })),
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
      warning: t.Optional(
        t.Union([
          t.String({
            description:
              'Can be displayed when using LLM Extraction. Warning message will let you know any issues with the extraction.',
          }),
          t.Null(),
        ]),
      ),
      changeTracking: t.Optional(
        t.Union([
          t.Object(
            {
              previousScrapeAt: t.Optional(
                t.Union([
                  t.Date({
                    description:
                      'The timestamp of the previous scrape that the current page is being compared against. Null if no previous scrape exists.',
                  }),
                  t.Null(),
                ]),
              ),
              changeStatus: t.Optional(
                t.UnionEnum(['new', 'same', 'changed', 'removed'], {
                  description:
                    "The result of the comparison between the two page versions. 'new' means this page did not exist before, 'same' means content has not changed, 'changed' means content has changed, 'removed' means the page was removed.",
                  default: undefined,
                }),
              ),
              visibility: t.Optional(
                t.UnionEnum(['visible', 'hidden'], {
                  description:
                    "The visibility of the current page/URL. 'visible' means the URL was discovered through an organic route (links or sitemap), 'hidden' means the URL was discovered through memory from previous crawls.",
                  default: undefined,
                }),
              ),
              diff: t.Optional(
                t.Union([
                  t.String({
                    description:
                      "Git-style diff of changes when using 'git-diff' mode. Only present when the mode is set to 'git-diff'.",
                  }),
                  t.Null(),
                ]),
              ),
              json: t.Optional(
                t.Union([
                  t.Object(
                    {},
                    {
                      description:
                        "JSON comparison results when using 'json' mode. Only present when the mode is set to 'json'. This will emit a list of all the keys and their values from the `previous` and `current` scrapes based on the type defined in the `schema`. Example [here](/features/change-tracking)",
                    },
                  ),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Change tracking information if `changeTracking` is in `formats`. Only present when the `changeTracking` format is requested.',
            },
          ),
          t.Null(),
        ]),
      ),
      branding: t.Optional(
        t.Union([
          t.Object(
            {
              colorScheme: t.Optional(
                t.UnionEnum(['light', 'dark'], {
                  description: 'The detected color scheme of the page.',
                  default: undefined,
                }),
              ),
              logo: t.Optional(
                t.Union([t.String({ description: 'URL of the primary logo.' }), t.Null()]),
              ),
              colors: t.Optional(
                t.Union([
                  t.Object(
                    {
                      primary: t.Optional(t.String({ description: 'Primary brand color (hex).' })),
                      secondary: t.Optional(
                        t.String({ description: 'Secondary brand color (hex).' }),
                      ),
                      accent: t.Optional(t.String({ description: 'Accent color (hex).' })),
                      background: t.Optional(t.String({ description: 'Background color (hex).' })),
                      textPrimary: t.Optional(
                        t.String({ description: 'Primary text color (hex).' }),
                      ),
                      textSecondary: t.Optional(
                        t.String({ description: 'Secondary text color (hex).' }),
                      ),
                      link: t.Optional(t.String({ description: 'Link color (hex).' })),
                      success: t.Optional(
                        t.String({ description: 'Success/positive color (hex).' }),
                      ),
                      warning: t.Optional(t.String({ description: 'Warning color (hex).' })),
                      error: t.Optional(t.String({ description: 'Error/danger color (hex).' })),
                    },
                    { description: 'Brand colors extracted from the page.' },
                  ),
                  t.Null(),
                ]),
              ),
              fonts: t.Optional(
                t.Union([
                  t.Array(
                    t.Object({
                      family: t.Optional(t.String({ description: 'Font family name.' })),
                    }),
                    { description: 'Array of font families used on the page.' },
                  ),
                  t.Null(),
                ]),
              ),
              typography: t.Optional(
                t.Union([
                  t.Object(
                    {
                      fontFamilies: t.Optional(
                        t.Object(
                          {
                            primary: t.Optional(t.String({ description: 'Primary font family.' })),
                            heading: t.Optional(t.String({ description: 'Heading font family.' })),
                            code: t.Optional(
                              t.String({ description: 'Code/monospace font family.' }),
                            ),
                          },
                          { description: 'Font families by role.' },
                        ),
                      ),
                      fontSizes: t.Optional(
                        t.Object(
                          {
                            h1: t.Optional(t.String()),
                            h2: t.Optional(t.String()),
                            h3: t.Optional(t.String()),
                            body: t.Optional(t.String()),
                          },
                          { description: 'Font sizes for different text levels.' },
                        ),
                      ),
                      fontWeights: t.Optional(
                        t.Object(
                          {
                            light: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                            regular: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                            medium: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                            bold: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                          },
                          { description: 'Font weight definitions.' },
                        ),
                      ),
                      lineHeights: t.Optional(
                        t.Object(
                          { heading: t.Optional(t.String()), body: t.Optional(t.String()) },
                          { description: 'Line height values for different text types.' },
                        ),
                      ),
                    },
                    { description: 'Detailed typography information.' },
                  ),
                  t.Null(),
                ]),
              ),
              spacing: t.Optional(
                t.Union([
                  t.Object(
                    {
                      baseUnit: t.Optional(
                        t.Integer({
                          maximum: 9007199254740991,
                          description: 'Base spacing unit in pixels.',
                        }),
                      ),
                      borderRadius: t.Optional(t.String({ description: 'Default border radius.' })),
                      padding: t.Optional(t.Object({}, { description: 'Padding values.' })),
                      margins: t.Optional(t.Object({}, { description: 'Margin values.' })),
                    },
                    { description: 'Spacing and layout information.' },
                  ),
                  t.Null(),
                ]),
              ),
              components: t.Optional(
                t.Union([
                  t.Object(
                    {
                      buttonPrimary: t.Optional(
                        t.Object(
                          {
                            background: t.Optional(t.String()),
                            textColor: t.Optional(t.String()),
                            borderRadius: t.Optional(t.String()),
                          },
                          { description: 'Primary button styles.' },
                        ),
                      ),
                      buttonSecondary: t.Optional(
                        t.Object(
                          {
                            background: t.Optional(t.String()),
                            textColor: t.Optional(t.String()),
                            borderColor: t.Optional(t.String()),
                            borderRadius: t.Optional(t.String()),
                          },
                          { description: 'Secondary button styles.' },
                        ),
                      ),
                      input: t.Optional(t.Object({}, { description: 'Input field styles.' })),
                    },
                    { description: 'UI component styles.' },
                  ),
                  t.Null(),
                ]),
              ),
              icons: t.Optional(
                t.Union([t.Object({}, { description: 'Icon style information.' }), t.Null()]),
              ),
              images: t.Optional(
                t.Union([
                  t.Object(
                    {
                      logo: t.Optional(t.String({ description: 'Logo image URL.' })),
                      favicon: t.Optional(t.String({ description: 'Favicon URL.' })),
                      ogImage: t.Optional(t.String({ description: 'Open Graph image URL.' })),
                    },
                    { description: 'Brand images.' },
                  ),
                  t.Null(),
                ]),
              ),
              animations: t.Optional(
                t.Union([
                  t.Object({}, { description: 'Animation and transition settings.' }),
                  t.Null(),
                ]),
              ),
              layout: t.Optional(
                t.Union([
                  t.Object(
                    {},
                    { description: 'Layout configuration (grid, header/footer heights).' },
                  ),
                  t.Null(),
                ]),
              ),
              personality: t.Optional(
                t.Union([
                  t.Object(
                    {},
                    { description: 'Brand personality traits (tone, energy, target audience).' },
                  ),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Branding information extracted from the page if `branding` is in `formats`. Includes colors, fonts, typography, spacing, components, and more.',
            },
          ),
          t.Null(),
        ]),
      ),
      product: t.Optional(
        t.Union([
          t.Object(
            {
              title: t.String({ description: 'The product title.' }),
              brand: t.Optional(t.String({ description: 'The product brand or manufacturer.' })),
              category: t.Optional(
                t.String({
                  description:
                    "The product category, optionally as a breadcrumb path (e.g. 'Electronics > Audio > Headphones').",
                }),
              ),
              url: t.String({ description: 'The canonical URL of the product page.' }),
              description: t.Optional(t.String({ description: 'The product description.' })),
              variants: t.Array(
                t.Object({
                  id: t.Optional(t.String({ description: 'The variant identifier.' })),
                  sku: t.Optional(t.String({ description: 'The variant SKU.' })),
                  title: t.Optional(t.String({ description: 'The variant title.' })),
                  values: t.Optional(
                    t.Record(t.String(), t.String(), {
                      description: 'The variant option values (e.g. { "color": "Black" }).',
                    }),
                  ),
                  price: t.Optional(
                    t.Object(
                      {
                        amount: t.Number({ description: 'The numeric price amount.' }),
                        currency: t.Optional(
                          t.String({ description: "The ISO 4217 currency code (e.g. 'USD')." }),
                        ),
                        formatted: t.Optional(
                          t.String({
                            description: "The price formatted for display (e.g. '$199.99').",
                          }),
                        ),
                      },
                      { description: 'The current price of the variant.' },
                    ),
                  ),
                  sale: t.Optional(
                    t.Object(
                      {
                        originalPrice: t.Object(
                          {
                            amount: t.Number({ description: 'The numeric price amount.' }),
                            currency: t.Optional(
                              t.String({ description: "The ISO 4217 currency code (e.g. 'USD')." }),
                            ),
                            formatted: t.Optional(
                              t.String({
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
                  availability: t.Object(
                    {
                      inStock: t.Union([
                        t.Boolean({
                          description:
                            'true when the page says the variant is in stock, false when it says it is out of stock, and null when the page does not state stock.',
                        }),
                        t.Null(),
                      ]),
                      text: t.Optional(
                        t.String({
                          description: "Human-readable availability text (e.g. 'In Stock').",
                        }),
                      ),
                    },
                    {
                      description: 'The availability of the variant. Always present on a variant.',
                    },
                  ),
                  images: t.Optional(
                    t.Array(
                      t.Object({
                        url: t.String({ description: 'Image URL.' }),
                        alt: t.Optional(
                          t.String({ description: 'Alternative text for the image.' }),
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
          t.Null(),
        ]),
      ),
      menu: t.Optional(
        t.Union([
          t.Object(
            {
              isMenu: t.Boolean({ description: 'Whether the page was identified as a menu.' }),
              confidence: t.Optional(
                t.Number({
                  description: 'A confidence score between 0 and 1 for the menu extraction.',
                }),
              ),
              merchant: t.Optional(
                t.Object(
                  {
                    name: t.String({ description: 'The merchant name.' }),
                    type: t.Optional(
                      t.String({ description: "The merchant type (e.g. 'restaurant')." }),
                    ),
                  },
                  { description: 'The merchant the menu belongs to.' },
                ),
              ),
              currency: t.Optional(
                t.String({
                  description:
                    "The ISO 4217 currency code for the menu (e.g. 'USD'), reported only when the page sources it.",
                }),
              ),
              sections: t.Array(
                t.Object({
                  id: t.Optional(t.String({ description: 'The section identifier.' })),
                  name: t.String({ description: 'The section name.' }),
                  description: t.Optional(
                    t.Union([t.String({ description: 'The section description.' }), t.Null()]),
                  ),
                  items: t.Array(
                    t.Object({
                      id: t.Optional(t.String({ description: 'The item identifier.' })),
                      name: t.String({ description: 'The item name.' }),
                      description: t.Optional(
                        t.Union([t.String({ description: 'The item description.' }), t.Null()]),
                      ),
                      images: t.Optional(
                        t.Array(
                          t.Object({
                            url: t.String({ description: 'Image URL.' }),
                            alt: t.Optional(
                              t.Union([
                                t.String({ description: 'Alternative text for the image.' }),
                                t.Null(),
                              ]),
                            ),
                          }),
                          { description: 'Item images.' },
                        ),
                      ),
                      price: t.Optional(
                        t.Object(
                          {
                            amount: t.Number({ description: 'The numeric price amount.' }),
                            currency: t.Optional(
                              t.String({ description: "The ISO 4217 currency code (e.g. 'USD')." }),
                            ),
                            formatted: t.Optional(
                              t.String({
                                description: "The price formatted for display (e.g. '$7.99').",
                              }),
                            ),
                          },
                          { description: 'The price of the item.' },
                        ),
                      ),
                      availability: t.Optional(
                        t.Object(
                          {
                            inStock: t.Boolean({ description: 'Whether the item is available.' }),
                            text: t.Optional(
                              t.Union([
                                t.String({ description: 'Human-readable availability text.' }),
                                t.Null(),
                              ]),
                            ),
                          },
                          { description: 'The availability of the item.' },
                        ),
                      ),
                      dietary: t.Optional(
                        t.Array(t.String(), {
                          description: "Dietary tags for the item (e.g. ['vegetarian']).",
                        }),
                      ),
                      calories: t.Optional(
                        t.Union([t.Number({ description: "The item's calorie count." }), t.Null()]),
                      ),
                      optionGroups: t.Optional(
                        t.Array(t.Object({}), {
                          description: 'Option/modifier groups for the item.',
                        }),
                      ),
                      identifiers: t.Optional(
                        t.Object(
                          {
                            merchantItemId: t.Optional(
                              t.String({ description: "The merchant's own item ID." }),
                            ),
                          },
                          { description: 'Merchant-specific identifiers for the item.' },
                        ),
                      ),
                      url: t.Optional(
                        t.Union([
                          t.String({ description: 'The canonical URL of the item.' }),
                          t.Null(),
                        ]),
                      ),
                      sourceUrl: t.Optional(
                        t.Union([
                          t.String({ description: 'The URL the item was extracted from.' }),
                          t.Null(),
                        ]),
                      ),
                    }),
                    { description: 'The items in the section.' },
                  ),
                }),
                { description: "Menu sections (e.g. 'Appetizers', 'Entrees')." },
              ),
              sourceUrl: t.Optional(
                t.Union([
                  t.String({ description: 'The URL the menu was extracted from.' }),
                  t.Null(),
                ]),
              ),
            },
            {
              description:
                'Menu information extracted from the page if `menu` is in `formats`. Includes the merchant, currency, and a list of sections, where each section carries items with description, images, price, availability, dietary tags, calories, and option groups.',
            },
          ),
          t.Null(),
        ]),
      ),
      tools: t.Optional(
        t.Union([
          t.Array(DiscoveredToolSchema, {
            description:
              "Tool contracts matched to the scraped page's domain. Present only when `domainTools` is `true` on the request. Requires Alexandria access and no zero data retention (403 otherwise); free.",
          }),
          t.Null(),
        ]),
      ),
    }),
  ),
})

export const FindToolsOptionsSchema = t.Object(
  {
    query: t.Optional(
      t.String({
        description:
          'Natural-language description of the data you need. Returns tools that match by meaning.',
      }),
    ),
    urls: t.Optional(
      t.Array(t.String({ format: 'uri' }), {
        description: 'Website URLs. Returns tools whose provider matches the domain of a URL.',
      }),
    ),
    providers: t.Optional(
      t.Array(t.String(), { description: 'Provider IDs to browse, e.g. `particle`.' }),
    ),
    categories: t.Optional(t.Array(t.String(), { description: 'Category IDs to browse.' })),
    groups: t.Optional(t.Array(t.String(), { description: 'Group IDs to browse.' })),
    capabilities: t.Optional(
      t.Array(t.String(), { description: 'Exact capability IDs to return.' }),
    ),
    level: t.Optional(
      t.UnionEnum(['providers', 'groups', 'tools'], {
        description: 'The catalogue level to list in `items`.',
        default: undefined,
      }),
    ),
    expand: t.Optional(
      t.Array(t.UnionEnum(['options', 'response', 'examples'], { default: undefined }), {
        description:
          'Contract parts to include on each tool. Use `["options", "response"]` for inputs and output shape, add `examples` for example payloads, or use `[]` for compact results.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Maximum number of items on the page.',
      }),
    ),
    offset: t.Optional(
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'Number of items to skip, for pagination.',
      }),
    ),
  },
  {
    title: 'Find Tools options',
    description:
      'Options for the Find Tools capability (`provider: firecrawl`, `capability: find-tools`) in an `alexandria` call. Find Tools is free and does not execute the tools it returns. All fields are optional. Selectors narrow the results.',
  },
)

export const AlexandriaCallSchema = t.Object(
  {
    provider: t.String({
      minLength: 1,
      maxLength: 200,
      description: 'The catalogued provider to call, e.g. `fred`.',
    }),
    capability: t.String({
      minLength: 1,
      maxLength: 200,
      description: 'The provider-relative capability to invoke, e.g. `series/observations`.',
    }),
    options: t.Optional(
      t.Union(
        [
          FindToolsOptionsSchema,
          t.Object(
            {},
            {
              title: 'Capability options',
              description: 'Options for any other capability, as its contract defines them.',
            },
          ),
        ],
        {
          description:
            'Capability-specific options passed through to the provider tool. For Find Tools (`provider: firecrawl`, `capability: find-tools`), use `FindToolsOptions`.',
          default: {},
        },
      ),
    ),
  },
  { description: 'A single provider tool to execute from the Alexandria catalogue.' },
)

export const FindToolsDataSchema = t.Object(
  {
    level: t.UnionEnum(['providers', 'groups', 'tools'], {
      description: 'The catalogue level of the items on this page.',
      default: undefined,
    }),
    items: t.Array(
      t.Object({
        id: t.String({ description: "The entry's identifier." }),
        name: t.String({ description: 'Human-readable name of the entry.' }),
        next: t.Optional(AlexandriaCallSchema),
        execute: t.Optional(
          t.Object(
            { provider: t.String(), capability: t.String() },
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
    total: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      description: 'Total number of entries that match the selectors.',
    }),
    next: t.Optional(t.Union([AlexandriaCallSchema, t.Null()])),
  },
  {
    title: 'Find Tools result',
    description:
      'One page of the Alexandria catalogue, returned in `data.alexandria[].data` for a Find Tools call. The call costs 0 credits.',
  },
)

export const AlexandriaResultSchema = t.Union(
  [
    t.Object(
      {
        provider: t.String({ description: 'The provider that was called.' }),
        capability: t.String({ description: 'The capability that was invoked.' }),
        creditsCost: t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Credits charged for this call.',
        }),
        data: t.Union([FindToolsDataSchema, t.Unknown()], {
          description:
            "The provider's response payload. For Find Tools (`provider: firecrawl`, `capability: find-tools`), this is a `FindToolsData` page.",
        }),
        records: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Number of records returned, when applicable.',
          }),
        ),
        upstreamStatus: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'HTTP status code returned by the upstream provider, when applicable.',
          }),
        ),
      },
      { title: 'Success' },
    ),
    t.Object(
      {
        provider: t.Optional(t.String({ description: 'The provider that was called.' })),
        capability: t.Optional(t.String({ description: 'The capability that was invoked.' })),
        creditsCost: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Always 0 for a failed call.',
            default: 0,
          }),
        ),
        error: t.Object({
          code: t.String({ description: 'Machine-readable error code for this call.' }),
          message: t.String({ description: 'Human-readable error message for this call.' }),
          status: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'HTTP status code returned by the upstream provider, when applicable.',
            }),
          ),
        }),
      },
      { title: 'Error' },
    ),
  ],
  {
    description:
      'The outcome of one executed Alexandria call, returned in the same order as the request.',
  },
)

export const AlexandriaScrapeResponseSchema = t.Object(
  {
    success: t.Boolean({ example: true }),
    scrape_id: t.String({
      description:
        'Identifier for this request. A completed request replays the same response and `scrape_id` when retried with the same `x-request-id`.',
    }),
    data: t.Object({
      alexandria: t.Array(AlexandriaResultSchema, {
        description:
          'Results for each requested Alexandria call, in the same order as the request.',
      }),
      creditsCost: t.Integer({
        maximum: 9007199254740991,
        description: 'Sum of `creditsCost` across successful items.',
      }),
    }),
  },
  {
    description:
      'Response returned when the request executed Alexandria provider tools instead of scraping a URL.',
  },
)

export const CrawlStatusResponseObjSchema = t.Object({
  status: t.Optional(
    t.String({
      description: 'The current status of the crawl. Can be `scraping`, `completed`, or `failed`.',
    }),
  ),
  total: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of pages that were attempted to be crawled.',
    }),
  ),
  completed: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of pages that have been successfully crawled.',
    }),
  ),
  creditsUsed: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of credits used for the crawl.',
    }),
  ),
  expiresAt: t.Optional(t.Date({ description: 'The date and time when the crawl will expire.' })),
  createdAt: t.Optional(t.Date({ description: 'The date and time when the crawl was started.' })),
  completedAt: t.Optional(
    t.Date({
      description:
        'The date and time when the crawl finished. Present only when the crawl is in a terminal state (`completed`, `failed`, or `cancelled`).',
    }),
  ),
  duration: t.Optional(
    t.Number({
      description:
        'Crawl duration in seconds. For terminal crawls, this is the elapsed time from `createdAt` to `completedAt`. For in-progress crawls, it is the elapsed time from `createdAt` to now.',
    }),
  ),
  next: t.Optional(
    t.Union([
      t.String({
        description:
          'The URL to retrieve the next 10MB of data. Returned if the crawl is not completed or if the response is larger than 10MB.',
      }),
      t.Null(),
    ]),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        markdown: t.Optional(t.String()),
        pages: t.Optional(
          t.Union([
            t.Array(
              t.Object({
                pageNumber: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '1-based physical PDF page number.',
                  }),
                ),
                markdown: t.Optional(t.String()),
              }),
              {
                description:
                  'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
              },
            ),
            t.Null(),
          ]),
        ),
        blocks: t.Optional(
          t.Union([
            t.Array(
              t.Object({
                pageNumber: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '1-based physical PDF page number.',
                  }),
                ),
                width: t.Optional(
                  t.Union([
                    t.Number({
                      description:
                        'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                    }),
                    t.Null(),
                  ]),
                ),
                height: t.Optional(
                  t.Union([
                    t.Number({
                      description: 'Page render height in px. Null for pages that never rendered.',
                    }),
                    t.Null(),
                  ]),
                ),
                status: t.Optional(
                  t.String({ description: 'Page-level rollup: ok | partial | failed.' }),
                ),
                items: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.Optional(
                        t.String({
                          description:
                            'Stable within a response: p<page>.b<index in reading order>.',
                        }),
                      ),
                      type: t.Optional(
                        t.String({
                          description:
                            'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                        }),
                      ),
                      label: t.Optional(
                        t.Union([
                          t.String({
                            description:
                              'Raw layout-model label, passthrough for forward compatibility.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      bbox: t.Optional(
                        t.Union([
                          t.Array(t.Number(), {
                            minItems: 4,
                            maxItems: 4,
                            description:
                              '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      content: t.Optional(
                        t.String({
                          description:
                            'Markdown fragment this block contributed to the document markdown.',
                        }),
                      ),
                      markdownSpan: t.Optional(
                        t.Union([
                          t.Array(t.Integer({ maximum: 9007199254740991 }), {
                            minItems: 2,
                            maxItems: 2,
                            description:
                              "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                          }),
                          t.Null(),
                        ]),
                      ),
                      readingOrder: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      source: t.Optional(
                        t.Union([
                          t.String({
                            description:
                              'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                          }),
                          t.Null(),
                        ]),
                      ),
                      confidence: t.Optional(
                        t.Object({
                          layout: t.Optional(
                            t.Union([
                              t.Number({
                                description:
                                  'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          ocr: t.Optional(
                            t.Union([
                              t.Number({
                                description:
                                  'Text confidence when the source path provides one; null otherwise.',
                              }),
                              t.Null(),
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
            t.Null(),
          ]),
        ),
        html: t.Optional(
          t.Union([
            t.String({
              description: 'HTML version of the content on page if `includeHtml`  is true',
            }),
            t.Null(),
          ]),
        ),
        rawHtml: t.Optional(
          t.Union([
            t.String({ description: 'Raw HTML content of the page if `includeRawHtml`  is true' }),
            t.Null(),
          ]),
        ),
        rawBase64: t.Optional(
          t.Union([
            t.String({
              description:
                'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
            }),
            t.Null(),
          ]),
        ),
        links: t.Optional(
          t.Array(t.String(), {
            description: 'List of links on the page if `includeLinks` is true',
          }),
        ),
        screenshot: t.Optional(
          t.Union([
            t.String({ description: 'Screenshot of the page if `includeScreenshot` is true' }),
            t.Null(),
          ]),
        ),
        metadata: t.Optional(
          t.Object({
            title: t.Optional(
              t.Union([t.String(), t.Array(t.String())], {
                description: 'Title extracted from the page, can be a string or array of strings',
              }),
            ),
            description: t.Optional(
              t.Union([t.String(), t.Array(t.String())], {
                description:
                  'Description extracted from the page, can be a string or array of strings',
              }),
            ),
            language: t.Optional(
              t.Union([
                t.Union([t.String(), t.Array(t.String())], {
                  description:
                    'Language extracted from the page, can be a string or array of strings',
                }),
                t.Null(),
              ]),
            ),
            sourceURL: t.Optional(
              t.String({
                format: 'uri',
                description:
                  "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
              }),
            ),
            url: t.Optional(
              t.String({
                format: 'uri',
                description: 'The final URL of the page after all redirects have been followed.',
              }),
            ),
            keywords: t.Optional(
              t.Union([t.String(), t.Array(t.String())], {
                description:
                  'Keywords extracted from the page, can be a string or array of strings',
              }),
            ),
            ogLocaleAlternate: t.Optional(
              t.Array(t.String(), { description: 'Alternative locales for the page' }),
            ),
            '<any other metadata> ': t.Optional(t.String()),
            statusCode: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'The status code of the page' }),
            ),
            numPages: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
              }),
            ),
            totalPages: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
              }),
            ),
            error: t.Optional(
              t.Union([t.String({ description: 'The error message of the page' }), t.Null()]),
            ),
            concurrencyLimited: t.Optional(
              t.Boolean({
                description: 'Whether this scrape was throttled due to team concurrency limits',
              }),
            ),
            concurrencyQueueDurationMs: t.Optional(
              t.Number({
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
})

export const CrawlErrorsResponseObjSchema = t.Object({
  errors: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(t.String()),
        timestamp: t.Optional(
          t.Union([t.String({ description: 'ISO timestamp of failure' }), t.Null()]),
        ),
        url: t.Optional(t.String({ description: 'Scraped URL' })),
        error: t.Optional(t.String({ description: 'Error message' })),
      }),
      { description: 'Errored scrape jobs and error details' },
    ),
  ),
  robotsBlocked: t.Optional(
    t.Array(t.String(), {
      description: 'List of URLs that were attempted in scraping but were blocked by robots.txt',
    }),
  ),
})

export const BatchScrapeStatusResponseObjSchema = t.Object({
  status: t.Optional(
    t.String({
      description:
        'The current status of the batch scrape. Can be `scraping`, `completed`, or `failed`.',
    }),
  ),
  total: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The total number of pages that were attempted to be scraped.',
    }),
  ),
  completed: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of pages that have been successfully scraped.',
    }),
  ),
  creditsUsed: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'The number of credits used for the batch scrape.',
    }),
  ),
  expiresAt: t.Optional(
    t.Date({ description: 'The date and time when the batch scrape will expire.' }),
  ),
  createdAt: t.Optional(
    t.Date({ description: 'The date and time when the batch scrape was started.' }),
  ),
  completedAt: t.Optional(
    t.Date({
      description:
        'The date and time when the batch scrape finished. Present only when the batch scrape is in a terminal state (`completed`, `failed`, or `cancelled`).',
    }),
  ),
  duration: t.Optional(
    t.Number({
      description:
        'Batch scrape duration in seconds. For terminal batch scrapes, this is the elapsed time from `createdAt` to `completedAt`. For in-progress batch scrapes, it is the elapsed time from `createdAt` to now.',
    }),
  ),
  next: t.Optional(
    t.Union([
      t.String({
        description:
          'The URL to retrieve the next 10MB of data. Returned if the batch scrape is not completed or if the response is larger than 10MB.',
      }),
      t.Null(),
    ]),
  ),
  data: t.Optional(
    t.Array(
      t.Object({
        markdown: t.Optional(t.String()),
        pages: t.Optional(
          t.Union([
            t.Array(
              t.Object({
                pageNumber: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '1-based physical PDF page number.',
                  }),
                ),
                markdown: t.Optional(t.String()),
              }),
              {
                description:
                  'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
              },
            ),
            t.Null(),
          ]),
        ),
        blocks: t.Optional(
          t.Union([
            t.Array(
              t.Object({
                pageNumber: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
                    description: '1-based physical PDF page number.',
                  }),
                ),
                width: t.Optional(
                  t.Union([
                    t.Number({
                      description:
                        'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                    }),
                    t.Null(),
                  ]),
                ),
                height: t.Optional(
                  t.Union([
                    t.Number({
                      description: 'Page render height in px. Null for pages that never rendered.',
                    }),
                    t.Null(),
                  ]),
                ),
                status: t.Optional(
                  t.String({ description: 'Page-level rollup: ok | partial | failed.' }),
                ),
                items: t.Optional(
                  t.Array(
                    t.Object({
                      id: t.Optional(
                        t.String({
                          description:
                            'Stable within a response: p<page>.b<index in reading order>.',
                        }),
                      ),
                      type: t.Optional(
                        t.String({
                          description:
                            'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                        }),
                      ),
                      label: t.Optional(
                        t.Union([
                          t.String({
                            description:
                              'Raw layout-model label, passthrough for forward compatibility.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      bbox: t.Optional(
                        t.Union([
                          t.Array(t.Number(), {
                            minItems: 4,
                            maxItems: 4,
                            description:
                              '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                          }),
                          t.Null(),
                        ]),
                      ),
                      content: t.Optional(
                        t.String({
                          description:
                            'Markdown fragment this block contributed to the document markdown.',
                        }),
                      ),
                      markdownSpan: t.Optional(
                        t.Union([
                          t.Array(t.Integer({ maximum: 9007199254740991 }), {
                            minItems: 2,
                            maxItems: 2,
                            description:
                              "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                          }),
                          t.Null(),
                        ]),
                      ),
                      readingOrder: t.Optional(t.Integer({ maximum: 9007199254740991 })),
                      source: t.Optional(
                        t.Union([
                          t.String({
                            description:
                              'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                          }),
                          t.Null(),
                        ]),
                      ),
                      confidence: t.Optional(
                        t.Object({
                          layout: t.Optional(
                            t.Union([
                              t.Number({
                                description:
                                  'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                              }),
                              t.Null(),
                            ]),
                          ),
                          ocr: t.Optional(
                            t.Union([
                              t.Number({
                                description:
                                  'Text confidence when the source path provides one; null otherwise.',
                              }),
                              t.Null(),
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
            t.Null(),
          ]),
        ),
        html: t.Optional(
          t.Union([
            t.String({
              description: 'HTML version of the content on page if `includeHtml`  is true',
            }),
            t.Null(),
          ]),
        ),
        rawHtml: t.Optional(
          t.Union([
            t.String({ description: 'Raw HTML content of the page if `includeRawHtml`  is true' }),
            t.Null(),
          ]),
        ),
        rawBase64: t.Optional(
          t.Union([
            t.String({
              description:
                'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
            }),
            t.Null(),
          ]),
        ),
        links: t.Optional(
          t.Array(t.String(), {
            description: 'List of links on the page if `includeLinks` is true',
          }),
        ),
        screenshot: t.Optional(
          t.Union([
            t.String({ description: 'Screenshot of the page if `includeScreenshot` is true' }),
            t.Null(),
          ]),
        ),
        metadata: t.Optional(
          t.Object({
            title: t.Optional(
              t.Union([t.String(), t.Array(t.String())], {
                description: 'Title extracted from the page, can be a string or array of strings',
              }),
            ),
            description: t.Optional(
              t.Union([t.String(), t.Array(t.String())], {
                description:
                  'Description extracted from the page, can be a string or array of strings',
              }),
            ),
            language: t.Optional(
              t.Union([
                t.Union([t.String(), t.Array(t.String())], {
                  description:
                    'Language extracted from the page, can be a string or array of strings',
                }),
                t.Null(),
              ]),
            ),
            sourceURL: t.Optional(
              t.String({
                format: 'uri',
                description:
                  "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
              }),
            ),
            url: t.Optional(
              t.String({
                format: 'uri',
                description: 'The final URL of the page after all redirects have been followed.',
              }),
            ),
            keywords: t.Optional(
              t.Union([t.String(), t.Array(t.String())], {
                description:
                  'Keywords extracted from the page, can be a string or array of strings',
              }),
            ),
            ogLocaleAlternate: t.Optional(
              t.Array(t.String(), { description: 'Alternative locales for the page' }),
            ),
            '<any other metadata> ': t.Optional(t.String()),
            statusCode: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'The status code of the page' }),
            ),
            numPages: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
              }),
            ),
            totalPages: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description:
                  "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
              }),
            ),
            error: t.Optional(
              t.Union([t.String({ description: 'The error message of the page' }), t.Null()]),
            ),
            concurrencyLimited: t.Optional(
              t.Boolean({
                description: 'Whether this scrape was throttled due to team concurrency limits',
              }),
            ),
            concurrencyQueueDurationMs: t.Optional(
              t.Number({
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
})

export const CrawlResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  url: t.Optional(t.String({ format: 'uri' })),
})

export const BatchScrapeResponseObjSchema = t.Object({
  success: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  url: t.Optional(t.String({ format: 'uri' })),
  invalidURLs: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
      }),
      t.Null(),
    ]),
  ),
})

export const MapResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  links: t.Optional(
    t.Array(
      t.Object({
        url: t.String({ format: 'uri' }),
        title: t.Optional(t.String({ description: 'The title of the page, if available.' })),
        description: t.Optional(
          t.String({ description: 'A description of the page, if available.' }),
        ),
      }),
    ),
  ),
})

export const ExtractResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  id: t.Optional(t.String()),
  invalidURLs: t.Optional(
    t.Union([
      t.Array(t.String(), {
        description:
          'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
      }),
      t.Null(),
    ]),
  ),
})

export const ExtractStatusResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  data: t.Optional(t.Object({})),
  status: t.Optional(
    t.UnionEnum(['completed', 'processing', 'failed', 'cancelled'], {
      description: 'The current status of the extract job',
      default: undefined,
    }),
  ),
  expiresAt: t.Optional(t.Date()),
  tokensUsed: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'The number of tokens used by the extract job. Only available if the job is completed.',
    }),
  ),
})

export const SearchFeedbackRequestSchema = t.Object(
  {
    rating: t.UnionEnum(['good', 'partial', 'bad'], { default: undefined }),
    valuableSources: t.Optional(
      t.Array(
        t.Object({
          url: t.String({ format: 'uri' }),
          reason: t.Optional(t.String({ maxLength: 1000 })),
        }),
        { maxItems: 50 },
      ),
    ),
    missingContent: t.Optional(
      t.Array(
        t.Object({
          topic: t.String({ minLength: 1, maxLength: 200 }),
          description: t.Optional(t.String({ maxLength: 2000 })),
        }),
        { maxItems: 20 },
      ),
    ),
    querySuggestions: t.Optional(t.String({ maxLength: 2000 })),
    origin: t.Optional(t.String({ default: 'api' })),
    integration: t.Optional(t.Union([t.String(), t.Null()])),
  },
  {
    description:
      "For 'good', include valuableSources. For 'partial', include valuableSources or missingContent. For 'bad', include missingContent or querySuggestions.",
  },
)

export const SupportAskRequestSchema = t.Object({
  question: t.String({ description: 'Question or issue for the support agent to diagnose.' }),
  rationale: t.Optional(
    t.String({ description: 'Optional context about what the end user is trying to accomplish.' }),
  ),
})

export const SupportAskResponseSchema = t.Object({
  answer: t.Optional(t.String({ description: 'Diagnosis and recommended fix.' })),
  confidence: t.Optional(t.UnionEnum(['high', 'medium', 'low'], { default: undefined })),
  fixParameters: t.Optional(
    t.Union([
      t.Object({}, { description: 'Machine-readable API parameters that may fix the issue.' }),
      t.Null(),
    ]),
  ),
  validation: t.Optional(
    t.Union([
      t.Object(
        {},
        { description: 'Validation result when the support agent tested or attempted a fix.' },
      ),
      t.Null(),
    ]),
  ),
  feedback: t.Optional(
    t.Union([
      t.Object(
        {},
        { description: 'Present when the support agent is blocked or needs more information.' },
      ),
      t.Null(),
    ]),
  ),
  durationMs: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Total support-agent execution time in milliseconds.',
    }),
  ),
})

export const SupportProxyErrorResponseSchema = t.Object({
  error: t.Optional(t.String({ description: 'Support proxy or upstream error code.' })),
})

export const ResearchIdMapSchema = t.Record(t.String(), t.Array(t.String()), {
  example: { arxiv: ['2105.05233'] },
  description: 'Source identifiers grouped by namespace.',
})

export const ResearchPaperSignalsSchema = t.Object({
  structural: t.Number({ format: 'double', description: 'Raw structural graph signal.' }),
  semantic: t.Number({ format: 'double', description: 'Semantic score from the intent search.' }),
  articleRank: t.Number({
    format: 'double',
    description: 'Structural expansion article-rank score.',
  }),
  seedOverlap: t.Integer({
    minimum: 0,
    maximum: 9007199254740991,
    description: 'Number of distinct seeds connected to this candidate.',
  }),
})

export const ResearchPaperResultSchema = t.Object({
  paperId: t.String({
    description: 'Canonical paper id, or web:<url> for SERP-discovered display results.',
  }),
  primaryId: t.String({
    description: 'Preferred cite/fetch id such as arxiv:<id>, pmid:<id>, pmcid:<id>, or doi:<id>.',
  }),
  ids: t.Optional(ResearchIdMapSchema),
  title: t.String(),
  abstract: t.String(),
  score: t.Number({ format: 'double' }),
  signals: t.Optional(ResearchPaperSignalsSchema),
})

export const ResearchPaperMetadataSchema = t.Object({
  paperId: t.String({ description: 'Canonical paper id.' }),
  ids: t.Optional(ResearchIdMapSchema),
  title: t.String(),
  abstract: t.String(),
  authors: t.Optional(t.String({ description: 'Comma-joined author names.' })),
  categories: t.Optional(t.Array(t.String(), { description: 'Paper categories.' })),
  createdDate: t.Optional(t.String({ description: 'Original creation date string.' })),
  updateDate: t.Optional(t.String({ description: 'Last-updated date string.' })),
})

export const ResearchPassageSchema = t.Object({
  text: t.String({ description: 'In-body passage text. May include markdown tables.' }),
  score: t.Number({ format: 'double', description: 'Dense similarity score for the passage.' }),
})

export const ResearchSearchPapersResponseSchema = t.Object({
  success: t.Boolean(),
  results: t.Array(ResearchPaperResultSchema),
})

export const ResearchPaperMetadataResponseSchema = t.Object({
  success: t.Boolean(),
  paper: ResearchPaperMetadataSchema,
})

export const ResearchReadPaperResponseSchema = t.Object({
  success: t.Boolean(),
  paper: ResearchPaperMetadataSchema,
  paperId: t.String(),
  query: t.String(),
  passages: t.Array(ResearchPassageSchema),
})

export const ResearchSimilarPapersResponseSchema = t.Object({
  success: t.Boolean(),
  results: t.Array(ResearchPaperResultSchema),
  poolSize: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  truncated: t.Boolean(),
  note: t.Optional(t.Union([t.String(), t.Null()])),
})

export const DeveloperSearchResultSchema = t.Object({
  id: t.Optional(
    t.String({
      example: 'issue:firecrawl/firecrawl#1234',
      description:
        'Stable result id, such as `issue:owner/repo#123`. The prefix is the result kind.',
    }),
  ),
  url: t.Optional(t.String({ format: 'uri' })),
  title: t.Optional(
    t.String({
      description:
        'Frequently absent on `doc` results, where the source page carries no usable title. Fall back to `url`.',
    }),
  ),
  passages: t.Optional(
    t.Array(
      t.Object({
        text: t.Optional(t.String()),
        citation_url: t.Optional(
          t.String({ format: 'uri', description: 'URL to cite for this passage.' }),
        ),
        truncated: t.Optional(
          t.Boolean({
            description: 'Present and true when `text` omits bytes from the full passage.',
          }),
        ),
        served_span: t.Optional(
          t.Object(
            {
              start: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
              end: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
            },
            {
              description:
                'Byte offsets of `text` within the full passage when it is one contiguous span. Absent for table context assembled from separate rows.',
            },
          ),
        ),
        full_tokens_est: t.Optional(
          t.Integer({
            minimum: 0,
            maximum: 9007199254740991,
            description: 'Approximate token count of the full passage.',
          }),
        ),
      }),
      { description: 'Matched passages in markdown, so tables and code blocks survive.' },
    ),
  ),
  license: t.Optional(
    t.String({
      example: 'MIT',
      description:
        'SPDX license id, verbatim, including `NOASSERTION`. Absent when the license is not known.',
    }),
  ),
})

export const DeveloperSearchResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  results: t.Optional(t.Array(DeveloperSearchResultSchema)),
  coverage: t.Optional(
    t.Object(
      {
        doc: t.Optional(
          t.UnionEnum(['ok', 'degraded', 'unavailable', 'skipped'], { default: undefined }),
        ),
        issue: t.Optional(
          t.UnionEnum(['ok', 'degraded', 'unavailable', 'skipped'], { default: undefined }),
        ),
        pull_request: t.Optional(
          t.UnionEnum(['ok', 'degraded', 'unavailable', 'skipped'], { default: undefined }),
        ),
        readme: t.Optional(
          t.UnionEnum(['ok', 'degraded', 'unavailable', 'skipped'], { default: undefined }),
        ),
      },
      {
        description:
          'Outcome for each result type. Check this when an expected result type is missing: `skipped` means your `types` value did not ask for that type, while `degraded` or `unavailable` means the gap came from the index or from a filter, not from the query. A repository filter is one such cause — see [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
      },
    ),
  ),
  reranked: t.Optional(
    t.Boolean({ description: 'Whether the ranked list went through the reranking stage.' }),
  ),
  repos: t.Optional(
    t.Array(
      t.Object({
        repo: t.Optional(t.String()),
        indexed: t.Optional(t.Boolean()),
        types: t.Optional(
          t.Object(
            {
              issue: t.Optional(t.Boolean()),
              pullRequest: t.Optional(t.Boolean()),
              readme: t.Optional(t.Boolean()),
            },
            {
              description:
                'Which result types are indexed for this repository: `issue`, `pullRequest`, and `readme`.',
            },
          ),
        ),
      }),
      {
        example: [
          {
            repo: 'firecrawl/firecrawl',
            indexed: true,
            types: { issue: true, pullRequest: true, readme: true },
          },
        ],
        description:
          'Present only when `repos` was sent. Echoes each slug with whether it is indexed, plus a per-type breakdown under `types`.',
      },
    ),
  ),
  sources: t.Optional(
    t.Array(t.Object({ source: t.Optional(t.String()), indexed: t.Optional(t.Boolean()) }), {
      example: [
        { source: 'some-docs-site', indexed: true },
        { source: 'unknown-docs-site', indexed: false },
      ],
      description:
        'Present only when `sources` was sent. Reports each id exactly as requested along with whether it is indexed. `indexed: true` means the source has a published generation, so documentation evidence from it may appear; `indexed: false` means nothing from that id can match, which distinguishes an id that is not in the index from a query that simply found nothing.',
    }),
  ),
})

export const GovSearchResponseSchema = t.Object({
  success: t.Optional(t.Boolean()),
  data: t.Optional(
    t.Object({
      web: t.Optional(
        t.Array(
          t.Object({
            url: t.Optional(t.String({ format: 'uri' })),
            title: t.Optional(t.String()),
            description: t.Optional(
              t.String({ description: 'Matched snippet from the source document.' }),
            ),
            position: t.Optional(
              t.Integer({
                maximum: 9007199254740991,
                description: '1-based rank in the result list.',
              }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export const EndpointFeedbackRequestSchema = t.Intersect([
  SearchFeedbackRequestSchema,
  t.Object(
    {
      endpoint: t.UnionEnum(['search', 'scrape', 'parse', 'map'], { default: undefined }),
      jobId: t.String({ format: 'uuid' }),
      issues: t.Optional(
        t.Array(t.String({ pattern: '^[a-z0-9][a-z0-9_-]*$', maxLength: 80 }), { maxItems: 20 }),
      ),
      tags: t.Optional(
        t.Array(t.String({ pattern: '^[a-z0-9][a-z0-9_-]*$', maxLength: 80 }), { maxItems: 20 }),
      ),
      note: t.Optional(t.String({ maxLength: 4000 })),
      url: t.Optional(t.String({ format: 'uri' })),
      pageNumbers: t.Optional(
        t.Array(t.Integer({ minimum: 1, maximum: 9007199254740991 }), { maxItems: 100 }),
      ),
      metadata: t.Optional(
        t.Object(
          {},
          {
            description:
              'Small endpoint-specific metadata object. Must be 8KB or smaller; do not include full endpoint results.',
          },
        ),
      ),
      missingContent: t.Optional(
        t.Array(
          t.Object({
            topic: t.String({ minLength: 1, maxLength: 200 }),
            description: t.Optional(t.String({ maxLength: 2000 })),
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
])

export const FeedbackResponseSchema = t.Object({
  success: t.Boolean({ example: true }),
  feedbackId: t.String({ format: 'uuid' }),
  creditsRefunded: t.Number(),
  alreadySubmitted: t.Optional(t.Boolean()),
  dailyCapReached: t.Optional(t.Boolean()),
  creditsRefundedToday: t.Optional(t.Number()),
  dailyRefundCap: t.Optional(t.Number()),
  warning: t.Optional(t.String()),
})

export const FeedbackErrorResponseSchema = t.Object({
  success: t.Boolean({ example: false }),
  error: t.String(),
  feedbackErrorCode: t.Optional(t.String()),
  details: t.Optional(t.Array(t.Object({}))),
})

export const AgentPendingApprovalSchema = t.Object(
  {
    id: t.Optional(t.String({ description: 'Send this as `approvalId`.' })),
    kind: t.Optional(
      t.UnionEnum(['calls', 'terms'], {
        description:
          '`calls`: paid provider calls held back by `requireApproval`. `terms`: providers whose data terms need accepting (`onTermsRequired: "ask"`). Absent on items written before terms offers existed, which are `calls`.',
        default: undefined,
      }),
    ),
    reason: t.Optional(t.String({ description: 'Why the agent wants to make these calls.' })),
    calls: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.String({
              description: 'Pass in `exchange.approve.callIds` to approve only some calls.',
            }),
          ),
          provider: t.Optional(t.String()),
          capability: t.Optional(t.String()),
          input: t.Optional(t.Object({}, { description: 'The options the call would run with.' })),
          more: t.Optional(
            t.Array(t.Object({}), { description: 'Further inputs the same call would run with.' }),
          ),
          creditsEstimate: t.Optional(
            t.Union([
              t.Number({ description: 'Estimated credits, or null when unknown.' }),
              t.Null(),
            ]),
          ),
        }),
        { description: 'The paid calls waiting for approval. Empty on a `terms` approval.' },
      ),
    ),
    terms: t.Optional(
      t.Array(
        t.Object({
          provider: t.Optional(t.String()),
          name: t.Optional(t.String()),
          capability: t.Optional(t.String()),
          adds: t.Optional(t.String({ description: 'What the provider would add.' })),
          version: t.Optional(t.String({ description: 'The terms version.' })),
          digest: t.Optional(
            t.Union([
              t.String({
                description: 'Null when the catalog published no digest; `terms/show` returns it.',
              }),
              t.Null(),
            ]),
          ),
          url: t.Optional(
            t.String({ description: 'Where a person accepts the terms in the dashboard.' }),
          ),
        }),
        { description: 'On a `terms` approval, the providers whose terms need accepting.' },
      ),
    ),
    resolution: t.Optional(
      t.Union([
        t.Object(
          {
            approved: t.Optional(t.Boolean()),
            callIds: t.Optional(t.Array(t.String())),
            always: t.Optional(t.Boolean()),
            byRunId: t.Optional(t.String()),
          },
          { description: 'Null until a later turn answers the approval.' },
        ),
        t.Null(),
      ]),
    ),
  },
  {
    description:
      'What the turn stopped to ask. Answer it on the next turn of the thread with `exchange.approve` or `exchange.decline`.',
  },
)

export const AgentExchangeSummarySchema = t.Object(
  {
    enabled: t.Optional(t.Boolean()),
    toolkits: t.Optional(
      t.Array(t.String(), {
        description: 'Pinned providers. Empty or absent means every provider the team can use.',
      }),
    ),
    requireApproval: t.Optional(t.Boolean()),
    onTermsRequired: t.Optional(t.UnionEnum(['skip', 'ask'], { default: undefined })),
    paidCalls: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'Paid provider calls the run made.' }),
    ),
    creditsUsed: t.Optional(
      t.Union([
        t.Number({ description: 'Credits the provider calls used, or null when unknown.' }),
        t.Null(),
      ]),
    ),
    skippedProviders: t.Optional(
      t.Array(
        t.Object({
          provider: t.Optional(t.String()),
          name: t.Optional(t.String()),
          capability: t.Optional(t.String()),
          adds: t.Optional(t.String({ description: 'What the provider would have added.' })),
          reason: t.Optional(t.Literal('terms_required')),
          version: t.Optional(t.String({ description: 'The terms version.' })),
          termsUrl: t.Optional(
            t.String({ description: 'Where a person accepts the terms in the dashboard.' }),
          ),
        }),
        {
          description:
            'Providers that would have helped but need data terms your team has not accepted. Any `onTermsRequired` mode.',
        },
      ),
    ),
    requiresAction: t.Optional(
      t.Object(
        {
          type: t.Optional(t.Literal('accept_terms')),
          approvalId: t.Optional(
            t.String({
              description: 'The `terms` `pendingApproval` to answer once the terms are accepted.',
            }),
          ),
          providers: t.Optional(
            t.Array(
              t.Object({
                provider: t.Optional(t.String()),
                name: t.Optional(t.String()),
                capability: t.Optional(t.String()),
                adds: t.Optional(t.String()),
                version: t.Optional(t.String()),
                digest: t.Optional(
                  t.Union([
                    t.String({
                      description:
                        'Null when the catalog published no digest; `terms/show` returns it.',
                    }),
                    t.Null(),
                  ]),
                ),
                url: t.Optional(t.String()),
                show: t.Optional(
                  t.Object(
                    {},
                    {
                      description:
                        'The `terms/show` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
                    },
                  ),
                ),
                accept: t.Optional(
                  t.Object(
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
    description:
      'What the run did with Alexandria. `toolkits` and `requireApproval` are what the run resolved to after thread inheritance.',
  },
)
