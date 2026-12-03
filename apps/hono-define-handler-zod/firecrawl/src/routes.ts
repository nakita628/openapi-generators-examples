import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AuditMetadataSchema = z
  .strictObject({
    username: z
      .string()
      .max(1024)
      .meta({ description: 'The username associated with the request.' }),
  })
  .meta({
    description:
      'User attribution included with SIEM logging events when SIEM Logging is enabled for the organization.',
  })

export type AuditMetadata = z.infer<typeof AuditMetadataSchema>

export const AgentTraceAgentSchema = z
  .object({
    id: z.uuid(),
    role: z.enum(['orchestrator', 'subagent', 'system']),
    name: z.string(),
    parentId: z
      .uuid()
      .meta({ description: 'ID of the parent agent (present on subagents).' })
      .exactOptional(),
  })
  .meta({ description: 'Identity of the agent that emitted the event.' })

export type AgentTraceAgent = z.infer<typeof AgentTraceAgentSchema>

export const AgentTraceErrorSchema = z
  .object({
    code: z.enum(['cancelled', 'credit_limit_reached', 'parent_finished', 'refused', 'internal']),
    source: z.enum(['agent', 'tool', 'billing', 'system']),
    retryable: z.boolean(),
    message: z.string(),
  })
  .meta({ description: 'Structured error attached to terminal and error events.' })

export type AgentTraceError = z.infer<typeof AgentTraceErrorSchema>

export const AgentTraceArtifactSchema = z
  .object({
    kind: z.enum(['json', 'markdown', 'html', 'screenshot', 'text']),
    artifactId: z.string(),
    path: z
      .string()
      .meta({ description: 'Workspace path of the artifact, e.g. /workspace/data.json.' })
      .exactOptional(),
    snapshotId: z
      .uuid()
      .meta({
        description:
          "Pass to GET /agent/{jobId}/snapshots/{snapshotId} to fetch this snapshot's content.",
      }),
    change: z.enum(['init', 'partial', 'append', 'modify', 'update']),
    changedFields: z.array(z.string()).exactOptional(),
    itemCount: z.int().exactOptional(),
    sourceToolCallId: z
      .string()
      .meta({ description: 'The tool call that produced this change, when applicable.' })
      .exactOptional(),
  })
  .meta({ description: 'Descriptor for a change to an output artifact.' })

export type AgentTraceArtifact = z.infer<typeof AgentTraceArtifactSchema>

export const AgentTraceEventSchema = z
  .discriminatedUnion('type', [
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z.literal('run.started').meta({ description: 'Emitted when the run starts.' }),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z
        .literal('run.cancel_requested')
        .meta({
          description: 'Emitted when cancellation is requested (via DELETE /agent/{jobId}).',
        }),
      reason: z.literal('user'),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z.literal('run.finished').meta({ description: 'Terminal event for the run.' }),
      outcome: z.enum(['succeeded', 'failed', 'cancelled', 'refused', 'credit_limit_reached']),
      error: AgentTraceErrorSchema.nullable().meta({
        description: 'Null when outcome is succeeded; otherwise the structured error.',
      }),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z
        .literal('agent.started')
        .meta({ description: 'Emitted when an agent (orchestrator or subagent) starts.' }),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z.literal('agent.finished').meta({ description: 'Emitted when an agent finishes.' }),
      outcome: z.enum(['succeeded', 'failed', 'cancelled', 'refused']),
      durationMs: z.int(),
      error: AgentTraceErrorSchema.nullable().meta({
        description: 'Null when outcome is succeeded; otherwise the structured error.',
      }),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z
        .literal('browser.session.started')
        .meta({ description: 'Emitted when a browser session starts.' }),
      sessionId: z.string(),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z
        .literal('browser.session.finished')
        .meta({ description: 'Emitted when a browser session finishes.' }),
      sessionId: z.string(),
      durationMs: z.int(),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z
        .literal('progress.reported')
        .meta({ description: 'Emitted when the orchestrator reports progress.' }),
      phase: z.enum(['planning', 'working', 'finalizing']),
      message: z.string(),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z
        .literal('reasoning.summary')
        .meta({ description: "A summary of the agent's reasoning." }),
      text: z.string(),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z
        .literal('tool_call.started')
        .meta({ description: 'Emitted when a tool call starts.' }),
      toolCallId: z.string(),
      toolName: z.string(),
      parameters: z.any().meta({ description: 'The input passed to the tool (arbitrary JSON).' }),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z
        .literal('tool_call.finished')
        .meta({ description: 'Emitted when a tool call finishes.' }),
      toolCallId: z.string(),
      toolName: z.string(),
      result: z.any().meta({ description: 'The result returned by the tool (arbitrary JSON).' }),
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z
        .literal('artifact.updated')
        .meta({ description: 'Emitted when an output artifact changes.' }),
      artifact: AgentTraceArtifactSchema,
    }),
    z.object({
      schemaVersion: z.literal(1),
      eventId: z.uuid().meta({ description: 'Unique ID of this event.' }),
      runId: z.uuid().meta({ description: 'The agent job ID this event belongs to.' }),
      occurredAt: z.iso.datetime({ offset: true }),
      producerSequence: z
        .int()
        .meta({
          description: 'Monotonic sequence number from the emitting agent; order events by it.',
        }),
      agent: AgentTraceAgentSchema,
      type: z
        .literal('error.occurred')
        .meta({ description: 'Emitted when a non-fatal error occurs during the run.' }),
      error: AgentTraceErrorSchema,
    }),
  ])
  .meta({
    description:
      'A canonical execution event from an agent run. Every event carries the envelope fields schemaVersion, eventId, runId, occurredAt, producerSequence and agent; the type field discriminates the variant. usage.recorded events are internal and never exposed, and agent.started events omit the model field.',
  })

export type AgentTraceEvent = z.infer<typeof AgentTraceEventSchema>

export const SuccessResponseSchema = z.object({
  success: z
    .boolean()
    .meta({ examples: [true] })
    .exactOptional(),
})

export type SuccessResponse = z.infer<typeof SuccessResponseSchema>

export const MonitorScheduleSchema = z
  .object({
    cron: z
      .string()
      .meta({
        description: 'Five-field cron expression. Minimum interval is 5 minutes.',
        examples: ['*/30 * * * *'],
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description:
          'Natural language schedule. Supported examples include `every 30 minutes`, `every 15 minutes starting at :07`, `hourly`, `every 2 hours`, `daily`, `daily at 9:00`, `daily at 9am`, `daily at 5:30 PM`, and `weekly`.',
        examples: ['every 30 minutes'],
      })
      .exactOptional(),
    timezone: z
      .string()
      .default('UTC')
      .meta({ description: 'IANA timezone for the schedule.', examples: ['UTC'] })
      .exactOptional(),
  })
  .meta({ description: 'Schedule for monitor checks. Provide either `cron` or `text`.' })

export type MonitorSchedule = z.infer<typeof MonitorScheduleSchema>

export const MonitorWebhookSchema = z
  .object({
    url: z.url().meta({ description: 'The URL to send monitor webhooks to.' }),
    headers: z
      .record(z.string(), z.string())
      .meta({ description: 'Headers to send to the webhook URL.' })
      .exactOptional(),
    metadata: z
      .any()
      .meta({ description: 'Custom metadata included in webhook payloads.' })
      .exactOptional(),
    events: z
      .array(z.enum(['monitor.page', 'monitor.check.completed']))
      .meta({ description: 'Monitor webhook events to receive. Defaults to all monitor events.' })
      .exactOptional(),
  })
  .meta({ description: 'Webhook destination for monitor page and check completion events.' })

export type MonitorWebhook = z.infer<typeof MonitorWebhookSchema>

export const MonitorNotificationSchema = z.object({
  email: z
    .object({
      enabled: z.boolean().default(false).exactOptional(),
      recipients: z.array(z.email()).max(25).exactOptional(),
      includeDiffs: z
        .boolean()
        .default(false)
        .meta({ description: 'Include changed page details in email summaries.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type MonitorNotification = z.infer<typeof MonitorNotificationSchema>

export const FormatsSchema = z
  .array(
    z.xor([
      z.object({ type: z.literal('markdown') }),
      z.object({ type: z.literal('summary') }),
      z.object({ type: z.literal('html') }),
      z.object({ type: z.literal('rawHtml') }),
      z.object({ type: z.literal('rawBase64') }),
      z.object({ type: z.literal('links') }),
      z.object({ type: z.literal('images') }),
      z
        .object({
          type: z.literal('attributes'),
          selectors: z
            .array(
              z.strictObject({
                selector: z.string().meta({ description: 'CSS selector to find elements.' }),
                attribute: z
                  .string()
                  .meta({
                    description:
                      'Attribute name to extract (for example `data-vehicle-name` or `id`).',
                  }),
              }),
            )
            .meta({ description: 'The elements and attributes to extract.' }),
        })
        .meta({
          description:
            'Extract attribute values from the elements that match CSS selectors. Returns the values in the response `attributes` field.',
        }),
      z.object({
        type: z.literal('screenshot'),
        fullPage: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
          })
          .exactOptional(),
        quality: z
          .int()
          .meta({
            description:
              'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
          })
          .exactOptional(),
        viewport: z
          .object({
            width: z.int().meta({ description: 'The width of the viewport in pixels' }),
            height: z.int().meta({ description: 'The height of the viewport in pixels' }),
          })
          .exactOptional(),
      }),
      z.object({
        type: z.literal('json'),
        schema: z
          .object({})
          .meta({
            description:
              'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
          })
          .exactOptional(),
        prompt: z
          .string()
          .meta({ description: 'The prompt to use for the JSON output' })
          .exactOptional(),
        checkPromptInjection: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Deprecated: use the top-level `checkPromptInjection` scrape option, which this value is merged into. Defaults to false.',
            deprecated: true,
          })
          .exactOptional(),
      }),
      z.object({
        type: z.literal('changeTracking'),
        modes: z
          .array(z.enum(['git-diff', 'json']))
          .meta({
            description:
              "The mode to use for change tracking. 'git-diff' provides a detailed diff, and 'json' compares extracted JSON data.",
          })
          .exactOptional(),
        schema: z
          .object({})
          .meta({
            description:
              "Schema for JSON extraction when using 'json' mode. Defines the structure of data to extract and compare. Must conform to [JSON Schema](https://json-schema.org/).",
          })
          .exactOptional(),
        prompt: z
          .string()
          .meta({
            description:
              "Prompt to use for change tracking when using 'json' mode. If not provided, the default prompt will be used.",
          })
          .exactOptional(),
        tag: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Tag to use for change tracking. Tags can separate change tracking history into separate "branches", where change tracking with a specific tagwill only compare to scrapes made in the same tag. If not provided, the default tag (null) will be used.',
          })
          .exactOptional(),
      }),
      z.object({ type: z.literal('branding') }),
      z.object({ type: z.literal('product') }),
      z.object({ type: z.literal('menu') }),
      z
        .object({ type: z.literal('audio') })
        .meta({
          description:
            'Extract audio (MP3) from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
        }),
      z
        .object({ type: z.literal('video') })
        .meta({
          description:
            'Extract best-quality video from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
        }),
      z
        .object({
          type: z.literal('question'),
          question: z
            .string()
            .max(10000)
            .meta({
              description: 'The question to answer about the page. Maximum 10,000 characters.',
            }),
        })
        .meta({
          description:
            'Ask a natural-language question about the page. Returns the answer in the response `answer` field.',
        }),
      z
        .object({
          type: z.literal('highlights'),
          query: z
            .string()
            .max(10000)
            .meta({
              description:
                'The text-selection query to run against the page. Maximum 10,000 characters.',
            }),
        })
        .meta({
          description:
            'Find relevant source text from the page. Returns the selected text in the response `highlights` field.',
        }),
    ]),
  )
  .meta({
    description:
      "Output formats to include in the response. You can specify one or more formats, either as strings (e.g., `'markdown'`) or as objects with additional options (e.g., `{ type: 'json', schema: {...} }`). Some formats require specific options to be set. Example: `['markdown', { type: 'json', schema: {...} }]`.",
  })

export type Formats = z.infer<typeof FormatsSchema>

export const RedactPIIEntitySchema = z
  .enum(['PERSON', 'EMAIL', 'PHONE', 'LOCATION', 'FINANCIAL', 'SECRET'])
  .meta({ description: 'Public PII entity buckets supported by Firecrawl redaction.' })

export type RedactPIIEntity = z.infer<typeof RedactPIIEntitySchema>

export const RedactPIIOptionsSchema = z
  .strictObject({
    mode: z
      .enum(['accurate', 'aggressive', 'fast'])
      .default('accurate')
      .meta({
        description:
          'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
      })
      .exactOptional(),
    entities: z
      .array(RedactPIIEntitySchema)
      .meta({
        description:
          'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
      })
      .exactOptional(),
    replaceStyle: z
      .enum(['tag', 'mask', 'remove'])
      .default('tag')
      .meta({
        description:
          '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Tuning options for PII redaction.' })

export type RedactPIIOptions = z.infer<typeof RedactPIIOptionsSchema>

export const ThreatProtectionOverrideSchema = z
  .object({
    mode: z
      .enum(['off', 'normal'])
      .meta({
        description:
          'URL scanning mode for this request. `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
      })
      .exactOptional(),
    riskScoreThreshold: z
      .int()
      .min(0)
      .max(100)
      .meta({
        description:
          'Normalized risk score (0–100) at or above which a classifier verdict blocks the URL. Lower is stricter.',
        examples: [75],
      })
      .exactOptional(),
    blacklist: z
      .array(z.string())
      .max(1000)
      .meta({
        description:
          'Domains to always block, as plain domains (`example.com`) or wildcard globs (`*.example.com`). No protocol, path, or port.',
      })
      .exactOptional(),
    whitelist: z
      .array(z.string())
      .max(1000)
      .meta({
        description:
          'Domains to always allow, as plain domains or wildcard globs. Wins over every other rule.',
      })
      .exactOptional(),
    blockedTlds: z
      .array(z.string())
      .max(1000)
      .meta({
        description:
          'Top-level domains to block outright, lowercase without the leading dot (e.g. `zip`).',
      })
      .exactOptional(),
    failurePolicy: z
      .enum(['open', 'closed'])
      .meta({
        description:
          "What to do when the classifier can't be reached: `closed` blocks the request, `open` allows it.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      "Per-request [Threat Protection](https://docs.firecrawl.dev/features/threat-protection) override. Fields you provide replace the corresponding fields of your organization's policy for this request only; omitted fields keep their organization-level values. Requires Threat Protection to be enabled for your team (enterprise feature) — otherwise the request is rejected with a 403. If your organization has disabled request overrides, any request that includes this object is rejected with a 403. If Threat Protection is enforced for your team, `mode` may not be set to `off`.",
  })

export type ThreatProtectionOverride = z.infer<typeof ThreatProtectionOverrideSchema>

export const ScrapeOptionsSchema = z.object({
  formats: FormatsSchema.exactOptional(),
  onlyMainContent: z
    .boolean()
    .default(true)
    .meta({
      description:
        'Only return the main content of the page excluding headers, navs, footers, etc. This is a deterministic HTML-level filter applied before markdown is generated; no LLM is involved.',
    })
    .exactOptional(),
  onlyCleanContent: z
    .boolean()
    .default(false)
    .meta({
      description:
        "Beta. Run an additional LLM-based pass over the generated markdown to remove residual boilerplate that `onlyMainContent` can miss (cookie banners, ad blocks, social share widgets, breadcrumbs, newsletter signups, comment sections, related-article lists). Headings, lists, tables, code blocks, image references, and inline links are preserved. Can be combined with `onlyMainContent` (the most common setup) or used on its own. Skipped with a warning when the markdown exceeds the cleaning model's output token limit (the original markdown is preserved). Not supported on zero-data-retention requests.",
    })
    .exactOptional(),
  includeTags: z
    .array(z.string())
    .meta({ description: 'Tags to include in the output.' })
    .exactOptional(),
  excludeTags: z
    .array(z.string())
    .meta({ description: 'Tags to exclude from the output.' })
    .exactOptional(),
  maxAge: z
    .int()
    .default(172800000)
    .meta({
      description:
        'Returns a cached version of the page if it is younger than this age in milliseconds. If a cached version of the page is older than this value, the page will be scraped. If you do not need extremely fresh data, enabling this can speed up your scrapes by 500%. Defaults to 2 days.',
    })
    .exactOptional(),
  minAge: z
    .int()
    .meta({
      description:
        'When set, the request only checks the cache and never triggers a fresh scrape. The value is in milliseconds and specifies the minimum age the cached data must be. If matching cached data exists, it is returned instantly. If no cached data is found, a 404 with error code SCRAPE_NO_CACHED_DATA is returned. Set to 1 to accept any cached data regardless of age.',
    })
    .exactOptional(),
  headers: z
    .object({})
    .meta({
      description:
        'Headers to send with the request. Can be used to send cookies, user-agent, etc.',
    })
    .exactOptional(),
  waitFor: z
    .int()
    .max(60000)
    .default(0)
    .meta({
      description:
        "Specify a delay in milliseconds before fetching the content, allowing the page sufficient time to load. This waiting time is in addition to Firecrawl's smart wait feature.",
    })
    .exactOptional(),
  mobile: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Set to true if you want to emulate scraping from a mobile device. Useful for testing responsive pages and taking mobile screenshots.',
    })
    .exactOptional(),
  skipTlsVerification: z
    .boolean()
    .default(true)
    .meta({ description: 'Skip TLS certificate verification when making requests.' })
    .exactOptional(),
  timeout: z
    .int()
    .min(1000)
    .max(300000)
    .default(60000)
    .meta({
      description:
        'Timeout in milliseconds for the request. Minimum is 1000 (1 second). Default is 60000 (60 seconds). Maximum is 300000 (300 seconds).',
    })
    .exactOptional(),
  parsers: z
    .array(
      z.xor([
        z
          .enum(['pdf', 'image'])
          .meta({
            description:
              'Shorthand for a parser object with default options. `"pdf"` is the same as `{ "type": "pdf" }`.',
          }),
        z.strictObject({
          type: z.literal('pdf'),
          mode: z
            .enum(['fast', 'auto', 'ocr'])
            .default('auto')
            .meta({
              description:
                'PDF parsing mode. "fast": text-based extraction only (embedded text, fastest). "auto" (default): attempts fast extraction first, falls back to OCR if needed. "ocr": forces OCR parsing on every page.',
            })
            .exactOptional(),
          maxPages: z
            .int()
            .min(1)
            .max(10000)
            .meta({
              description:
                'Maximum number of pages to parse from the PDF. Must be a positive integer up to 10000.',
            })
            .exactOptional(),
          pages: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
            })
            .exactOptional(),
          blocks: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
            })
            .exactOptional(),
          pageMarkers: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
            })
            .exactOptional(),
        }),
        z
          .strictObject({ type: z.literal('image') })
          .meta({
            description:
              'Image OCR parser. It has no options. The PDF options (`mode`, `maxPages`, `pages`, `blocks`, `pageMarkers`) do not apply to images.',
          }),
      ]),
    )
    .default(['pdf', 'image'])
    .meta({
      description:
        'Controls how files are processed during scraping. Each item is a parser name (`"pdf"` or `"image"`) or a parser object. Both parsers are on by default.\n\n - **pdf**: PDF content is extracted and converted to markdown format, with billing based on the number of pages (1 credit per page).\n - **image**: Raster images (PNG, JPEG, JPEG 2000, TIFF, GIF, BMP, WebP, AVIF) are OCR\'d as one-page documents and converted to markdown. SVG and HEIC are not supported.\n\nIf you pass a list, parsers that are not in the list are off. For example, `["pdf"]` turns off image OCR, so image URLs fail as unsupported files. When an empty array is passed, the PDF file is returned in base64 encoding with a flat rate of 1 credit for the entire PDF.',
    })
    .exactOptional(),
  actions: z
    .array(
      z.xor([
        z.xor([
          z.strictObject({
            type: z
              .literal('wait')
              .meta({ description: 'Wait for a specified amount of milliseconds' }),
            milliseconds: z.int().min(1).meta({ description: 'Number of milliseconds to wait' }),
          }),
          z.strictObject({
            type: z.literal('wait').meta({ description: 'Wait for a specific element to appear' }),
            selector: z
              .string()
              .meta({ description: 'CSS selector to wait for', examples: ['#my-element'] }),
          }),
        ]),
        z.object({
          type: z
            .literal('screenshot')
            .meta({
              description:
                "Take a screenshot. The links will be in the response's `actions.screenshots` array.",
            }),
          fullPage: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
            })
            .exactOptional(),
          quality: z
            .int()
            .meta({
              description:
                'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
            })
            .exactOptional(),
          viewport: z
            .object({
              width: z.int().meta({ description: 'The width of the viewport in pixels' }),
              height: z.int().meta({ description: 'The height of the viewport in pixels' }),
            })
            .exactOptional(),
        }),
        z.object({
          type: z.literal('click').meta({ description: 'Click on an element' }),
          selector: z
            .string()
            .meta({
              description: 'Query selector to find the element by',
              examples: ['#load-more-button'],
            }),
          all: z
            .boolean()
            .default(false)
            .meta({
              description:
                'Clicks all elements matched by the selector, not just the first one. Does not throw an error if no elements match the selector.',
            })
            .exactOptional(),
        }),
        z.object({
          type: z
            .literal('write')
            .meta({
              description:
                "Write text into an input field, text area, or contenteditable element. Note: You must first focus the element using a 'click' action before writing. The text will be typed character by character to simulate keyboard input.",
            }),
          text: z.string().meta({ description: 'Text to type', examples: ['Hello, world!'] }),
        }),
        z
          .object({
            type: z.literal('press').meta({ description: 'Press a key on the page' }),
            key: z.string().meta({ description: 'Key to press', examples: ['Enter'] }),
          })
          .meta({
            description:
              'Press a key on the page. See https://asawicki.info/nosense/doc/devices/keyboard/key_codes.html for key codes.',
          }),
        z.object({
          type: z.literal('scroll').meta({ description: 'Scroll the page or a specific element' }),
          direction: z
            .enum(['up', 'down'])
            .default('down')
            .meta({ description: 'Direction to scroll' })
            .exactOptional(),
          selector: z
            .string()
            .meta({
              description: 'Query selector for the element to scroll',
              examples: ['#my-element'],
            })
            .exactOptional(),
        }),
        z.object({
          type: z
            .literal('scrape')
            .meta({
              description: 'Scrape the current page content, returns the url and the html.',
            }),
        }),
        z.object({
          type: z
            .literal('executeJavascript')
            .meta({ description: 'Execute JavaScript code on the page' }),
          script: z
            .string()
            .meta({
              description: 'JavaScript code to execute',
              examples: ["document.querySelector('.button').click();"],
            }),
        }),
        z.object({
          type: z
            .literal('pdf')
            .meta({
              description:
                'Generate a PDF of the current page. The PDF will be returned in the `actions.pdfs` array of the response.',
            }),
          format: z
            .enum([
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
            .default('Letter')
            .meta({ description: 'The page size of the resulting PDF' })
            .exactOptional(),
          landscape: z
            .boolean()
            .default(false)
            .meta({ description: 'Whether to generate the PDF in landscape orientation' })
            .exactOptional(),
          scale: z
            .number()
            .default(1)
            .meta({ description: 'The scale multiplier of the resulting PDF' })
            .exactOptional(),
        }),
      ]),
    )
    .meta({ description: 'Actions to perform on the page before grabbing the content' })
    .exactOptional(),
  location: z
    .object({
      country: z
        .string()
        .regex(/^[A-Z]{2}$/)
        .default('US')
        .meta({ description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')" })
        .exactOptional(),
      languages: z
        .array(z.string().meta({ examples: ['en-US'] }))
        .meta({
          description:
            'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
        })
        .exactOptional(),
    })
    .meta({
      description:
        "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
    })
    .exactOptional(),
  removeBase64Images: z
    .boolean()
    .default(true)
    .meta({
      description:
        "Removes all base 64 images from the markdown output, which may be overwhelmingly long. This does not affect html or rawHtml formats. The image's alt text remains in the output, but the URL is replaced with a placeholder.",
    })
    .exactOptional(),
  blockAds: z
    .boolean()
    .default(true)
    .meta({ description: 'Enables ad-blocking and cookie popup blocking.' })
    .exactOptional(),
  proxy: z
    .enum(['basic', 'enhanced', 'auto'])
    .default('auto')
    .meta({
      description:
        'Specifies the type of proxy to use.\n\n - **basic**: Proxies for scraping sites with none to basic anti-bot solutions. Fast and usually works.\n - **enhanced**: Enhanced proxies for scraping sites with advanced anti-bot solutions. Slower, but more reliable on certain sites. Billed at the same credit cost as basic.\n - **auto**: Firecrawl will automatically retry scraping with enhanced proxies if the basic proxy fails. Enhanced proxies carry no credit surcharge, so either way only the regular cost is billed.',
    })
    .exactOptional(),
  storeInCache: z
    .boolean()
    .default(true)
    .meta({
      description:
        'If true, the page will be stored in the Firecrawl index and cache. Setting this to false is useful if your scraping activity may have data protection concerns. Using some parameters associated with sensitive scraping (e.g. actions, headers) will force this parameter to be false.',
    })
    .exactOptional(),
  lockdown: z
    .boolean()
    .default(false)
    .meta({
      description:
        "If true, serves the request from Firecrawl's cache only and never makes an outbound request to the target URL. Designed for compliance-constrained or air-gapped environments where the scrape request itself could leak sensitive information. On cache miss, returns a 404 with error code SCRAPE_LOCKDOWN_CACHE_MISS (the URL is never logged on miss). Lockdown requests are treated as zero data retention. Default maxAge is extended to 2 years so existing cached pages remain eligible. Billed at 5 credits on hit, 1 credit on cache miss.",
    })
    .exactOptional(),
  checkPromptInjection: z
    .boolean()
    .default(false)
    .meta({
      description:
        'When enabled, scans the page content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. Works with any format except rawBase64. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the scrape continues with a warning and the check is not billed.',
    })
    .exactOptional(),
  redactPII: z
    .xor([z.boolean(), RedactPIIOptionsSchema])
    .default(false)
    .meta({
      description:
        'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
    })
    .exactOptional(),
  profile: z
    .object({
      name: z
        .string()
        .min(1)
        .max(128)
        .meta({
          description:
            'A name for the profile. Scrapes with the same name share browser state (cookies, localStorage, sessions).',
        }),
      saveChanges: z
        .boolean()
        .default(true)
        .meta({
          description:
            'When true, browser state is saved back to the profile when the interact session stops. Set to false to load existing data without writing. Only one saving session is allowed at a time.',
        })
        .exactOptional(),
    })
    .meta({
      description:
        'Enable persistent browser storage across scrape and interact sessions. Pass a profile when scraping to preserve cookies, localStorage, and session data. Sessions with the same profile name share browser state.',
    })
    .exactOptional(),
  threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
  auditMetadata: AuditMetadataSchema.exactOptional(),
})

export type ScrapeOptions = z.infer<typeof ScrapeOptionsSchema>

export const MonitorTargetSchema = z.xor([
  z.object({
    id: z
      .uuid()
      .meta({ description: 'Optional stable ID for this target. Generated if omitted.' })
      .exactOptional(),
    type: z.literal('scrape'),
    urls: z.array(z.url()).min(1),
    scrapeOptions: ScrapeOptionsSchema.exactOptional(),
  }),
  z.object({
    id: z
      .uuid()
      .meta({ description: 'Optional stable ID for this target. Generated if omitted.' })
      .exactOptional(),
    type: z.literal('crawl'),
    url: z.url(),
    crawlOptions: z
      .object({})
      .meta({
        description:
          'Crawl options such as `limit`, `maxDepth`, `includePaths`, and `excludePaths`.',
      })
      .exactOptional(),
    scrapeOptions: ScrapeOptionsSchema.exactOptional(),
  }),
  z
    .object({
      id: z
        .uuid()
        .meta({ description: 'Optional stable ID for this target. Generated if omitted.' })
        .exactOptional(),
      type: z.literal('search'),
      queries: z
        .array(z.string().min(1).max(256))
        .min(1)
        .max(12)
        .meta({ description: 'Search queries to run on each check (1-12).' }),
      searchWindow: z
        .enum(['5m', '15m', '1h', '6h', '24h', '7d'])
        .default('24h')
        .meta({
          description: 'Recency filter — only consider results published within this window.',
        })
        .exactOptional(),
      maxResults: z
        .int()
        .min(1)
        .max(50)
        .default(10)
        .meta({
          description:
            'Total results to evaluate per check, merged and deduped across all queries (a combined cap, not per-query).',
        })
        .exactOptional(),
      includeDomains: z
        .array(z.string())
        .max(50)
        .meta({ description: 'Optional. Restrict results to these domains.' })
        .exactOptional(),
      excludeDomains: z
        .array(z.string())
        .max(50)
        .meta({ description: 'Optional. Drop results from these domains.' })
        .exactOptional(),
    })
    .meta({
      description:
        "Runs web search queries on each check and alerts on new results that match the monitor's goal. Requires a non-empty top-level `goal` on the monitor unless `judgeEnabled` is `false`.",
    }),
])

export type MonitorTarget = z.infer<typeof MonitorTargetSchema>

export const MonitorCreateRequestSchema = z.object({
  name: z.string().max(256),
  schedule: MonitorScheduleSchema,
  webhook: MonitorWebhookSchema.exactOptional(),
  notification: MonitorNotificationSchema.exactOptional(),
  targets: z.array(MonitorTargetSchema).min(1).max(50),
  retentionDays: z.int().min(1).max(365).default(30).exactOptional(),
  goal: z
    .string()
    .max(2000)
    .nullable()
    .meta({
      description:
        'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
    })
    .exactOptional(),
  judgeEnabled: z
    .boolean()
    .meta({
      description:
        'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
    })
    .exactOptional(),
})

export type MonitorCreateRequest = z.infer<typeof MonitorCreateRequestSchema>

export const MonitorUpdateRequestSchema = z
  .object({
    name: z.string().max(256).exactOptional(),
    schedule: MonitorScheduleSchema.exactOptional(),
    webhook: MonitorWebhookSchema.exactOptional(),
    notification: MonitorNotificationSchema.exactOptional(),
    targets: z.array(MonitorTargetSchema).min(1).max(50).exactOptional(),
    retentionDays: z.int().min(1).max(365).exactOptional(),
    goal: z
      .string()
      .max(2000)
      .nullable()
      .meta({
        description:
          'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
      })
      .exactOptional(),
    judgeEnabled: z
      .boolean()
      .meta({
        description:
          'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
      })
      .exactOptional(),
    status: z.enum(['active', 'paused']).exactOptional(),
  })
  .meta({ description: 'Partial monitor update payload. Include at least one field.' })

export type MonitorUpdateRequest = z.infer<typeof MonitorUpdateRequestSchema>

export const MonitorSummarySchema = z.object({
  totalPages: z.int().exactOptional(),
  same: z.int().exactOptional(),
  changed: z.int().exactOptional(),
  new: z.int().exactOptional(),
  removed: z.int().exactOptional(),
  error: z.int().exactOptional(),
})

export type MonitorSummary = z.infer<typeof MonitorSummarySchema>

export const MonitorSchema = z.object({
  id: z.uuid().exactOptional(),
  name: z.string().exactOptional(),
  status: z.enum(['active', 'paused', 'deleted']).exactOptional(),
  schedule: z
    .object({ cron: z.string().exactOptional(), timezone: z.string().exactOptional() })
    .exactOptional(),
  nextRunAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  lastRunAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  currentCheckId: z.uuid().nullable().exactOptional(),
  targets: z.array(MonitorTargetSchema).exactOptional(),
  webhook: MonitorWebhookSchema.exactOptional(),
  notification: MonitorNotificationSchema.exactOptional(),
  retentionDays: z.int().exactOptional(),
  estimatedCreditsPerMonth: z
    .int()
    .nullable()
    .meta({
      description:
        'Upper-bound monthly credit estimate. When judging is enabled, actual usage may be lower because judge credits are only charged for changed pages that are judged.',
    })
    .exactOptional(),
  lastCheckSummary: MonitorSummarySchema.exactOptional(),
  goal: z.string().nullable().exactOptional(),
  judgeEnabled: z.boolean().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type Monitor = z.infer<typeof MonitorSchema>

export const MonitorCheckSchema = z.object({
  id: z.uuid().exactOptional(),
  monitorId: z.uuid().exactOptional(),
  status: z
    .enum([
      'queued',
      'running',
      'completed',
      'failed',
      'partial',
      'skipped_overlap',
      'skipped_no_credits',
    ])
    .exactOptional(),
  trigger: z.enum(['scheduled', 'manual']).exactOptional(),
  scheduledFor: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  startedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  finishedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
  estimatedCredits: z
    .int()
    .nullable()
    .meta({
      description:
        'Upper-bound credits reserved for this check before Firecrawl knows how many pages changed and require judging.',
    })
    .exactOptional(),
  reservedCredits: z.int().nullable().exactOptional(),
  actualCredits: z
    .int()
    .nullable()
    .meta({
      description:
        'Final credits charged for this check after scrapes, crawls, and any changed-page judge calls complete.',
    })
    .exactOptional(),
  billingStatus: z.string().exactOptional(),
  summary: MonitorSummarySchema.exactOptional(),
  targetResults: z.array(z.any()).nullable().exactOptional(),
  notificationStatus: z.object({}).nullable().exactOptional(),
  error: z.string().nullable().exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
  updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type MonitorCheck = z.infer<typeof MonitorCheckSchema>

export const MonitorPageJudgmentSchema = z
  .object({
    meaningful: z
      .boolean()
      .meta({ description: 'Whether the changed page is meaningful for the monitor goal.' })
      .exactOptional(),
    confidence: z.enum(['high', 'medium', 'low']).exactOptional(),
    reason: z.string().exactOptional(),
    meaningfulChanges: z
      .array(
        z.object({
          type: z.enum(['added', 'removed', 'changed']).exactOptional(),
          before: z.string().nullable().exactOptional(),
          after: z.string().nullable().exactOptional(),
          reason: z.string().exactOptional(),
        }),
      )
      .meta({ description: 'Goal-relevant changes selected by the judge from the page diff.' })
      .exactOptional(),
  })
  .nullable()

export type MonitorPageJudgment = z.infer<typeof MonitorPageJudgmentSchema>

export const MonitorCheckPageSchema = z.object({
  id: z.uuid().exactOptional(),
  targetId: z.string().exactOptional(),
  url: z.url().exactOptional(),
  status: z.enum(['same', 'new', 'changed', 'removed', 'error']).exactOptional(),
  previousScrapeId: z.uuid().nullable().exactOptional(),
  currentScrapeId: z.uuid().nullable().exactOptional(),
  statusCode: z.int().nullable().exactOptional(),
  error: z.string().nullable().exactOptional(),
  metadata: z
    .object({})
    .nullable()
    .meta({
      description:
        'Extra per-page metadata. For search monitors this includes `searchStatus`, the finer-grained search disposition behind the top-level `status`: `alert` (maps to `new`), `already_seen`, `watching`, `ignored` (all map to `same`), or `skipped` (maps to `error`).',
    })
    .exactOptional(),
  judgment: MonitorPageJudgmentSchema.exactOptional(),
  diff: z
    .object({
      text: z
        .string()
        .meta({
          description: 'Unified markdown diff. Present on markdown-only and mixed-mode monitors.',
        })
        .exactOptional(),
      json: z
        .object({})
        .meta({
          description:
            'For markdown-only monitors, a parseDiff AST `{ files: [...] }`. For JSON-extraction (and mixed-mode) monitors, a per-field `{ previous, current }` map keyed by the JSON path into the extraction (e.g. `plans[0].price`).',
        })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        "Inline diff artifact when the page changed. The shape depends on what the monitor's scrapeOptions.formats asked for. Markdown-only monitors populate both `text` (unified diff) and `json` (parseDiff AST). JSON-extraction monitors populate `json` as a per-field `{previous, current}` map keyed by JSON path. Mixed-mode monitors (`changeTracking` with both `json` and `git-diff` modes) populate both `text` (markdown sidecar) and `json` (per-field diff).",
    })
    .exactOptional(),
  snapshot: z
    .object({
      json: z
        .object({})
        .meta({
          description:
            "The full structured JSON extracted on this run, matching the schema/prompt declared on the target's `changeTracking` format.",
        })
        .exactOptional(),
    })
    .nullable()
    .meta({
      description:
        'Snapshot of the current JSON extraction at this run. Present on JSON-extraction and mixed-mode monitors; absent for markdown-only monitors.',
    })
    .exactOptional(),
  createdAt: z.iso.datetime({ offset: true }).exactOptional(),
})

export type MonitorCheckPage = z.infer<typeof MonitorCheckPageSchema>

export const MonitorResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  data: MonitorSchema.exactOptional(),
})

export type MonitorResponse = z.infer<typeof MonitorResponseSchema>

export const MonitorListResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  data: z.array(MonitorSchema).exactOptional(),
})

export type MonitorListResponse = z.infer<typeof MonitorListResponseSchema>

export const MonitorRunResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  id: z.uuid().exactOptional(),
  data: MonitorCheckSchema.exactOptional(),
})

export type MonitorRunResponse = z.infer<typeof MonitorRunResponseSchema>

export const MonitorCheckListResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  data: z.array(MonitorCheckSchema).exactOptional(),
})

export type MonitorCheckListResponse = z.infer<typeof MonitorCheckListResponseSchema>

export const MonitorCheckDetailResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  next: z
    .string()
    .nullable()
    .meta({ description: 'URL to fetch the next page of monitor check page results, if any.' })
    .exactOptional(),
  data: z
    .intersection(
      MonitorCheckSchema,
      z.object({
        pages: z.array(MonitorCheckPageSchema).exactOptional(),
        next: z
          .string()
          .nullable()
          .meta({
            description: 'URL to fetch the next page of monitor check page results, if any.',
          })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type MonitorCheckDetailResponse = z.infer<typeof MonitorCheckDetailResponseSchema>

export const ParseFormatsSchema = z
  .array(
    z.xor([
      z.object({ type: z.literal('markdown') }),
      z.object({ type: z.literal('summary') }),
      z.object({ type: z.literal('html') }),
      z.object({ type: z.literal('rawHtml') }),
      z.object({ type: z.literal('links') }),
      z.object({ type: z.literal('images') }),
      z.object({
        type: z.literal('json'),
        schema: z
          .object({})
          .meta({
            description:
              'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
          })
          .exactOptional(),
        prompt: z
          .string()
          .meta({ description: 'The prompt to use for the JSON output' })
          .exactOptional(),
      }),
    ]),
  )
  .meta({
    description:
      'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
  })

export type ParseFormats = z.infer<typeof ParseFormatsSchema>

export const ParseOptionsSchema = z
  .object({
    formats: ParseFormatsSchema.exactOptional(),
    onlyMainContent: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Only return the main content of the page excluding headers, navs, footers, etc.',
      })
      .exactOptional(),
    includeTags: z
      .array(z.string())
      .meta({ description: 'Tags to include in the output.' })
      .exactOptional(),
    excludeTags: z
      .array(z.string())
      .meta({ description: 'Tags to exclude from the output.' })
      .exactOptional(),
    headers: z
      .object({})
      .meta({ description: 'Headers to send when additional network requests are required.' })
      .exactOptional(),
    timeout: z
      .int()
      .max(300000)
      .default(30000)
      .meta({
        description:
          'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
      })
      .exactOptional(),
    parsers: z
      .array(
        z.xor([
          z.strictObject({
            type: z.literal('pdf'),
            mode: z
              .enum(['fast', 'auto', 'ocr'])
              .default('auto')
              .meta({
                description:
                  'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
              })
              .exactOptional(),
            maxPages: z
              .int()
              .min(1)
              .max(10000)
              .meta({ description: 'Maximum number of pages to parse from the PDF.' })
              .exactOptional(),
            pages: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
              })
              .exactOptional(),
            blocks: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
              })
              .exactOptional(),
            pageMarkers: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
              })
              .exactOptional(),
          }),
        ]),
      )
      .meta({
        description: 'Controls file parser behavior when relevant (for example PDF parser mode).',
      })
      .exactOptional(),
    skipTlsVerification: z
      .boolean()
      .default(true)
      .meta({ description: 'Skip TLS certificate verification when making requests.' })
      .exactOptional(),
    removeBase64Images: z
      .boolean()
      .default(true)
      .meta({
        description: 'Remove base64-encoded images from output and keep alt text placeholders.',
      })
      .exactOptional(),
    blockAds: z
      .boolean()
      .default(true)
      .meta({ description: 'Enable ad and cookie popup blocking.' })
      .exactOptional(),
    checkPromptInjection: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
      })
      .exactOptional(),
    redactPII: z
      .xor([z.boolean(), RedactPIIOptionsSchema])
      .default(false)
      .meta({
        description:
          'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
      })
      .exactOptional(),
    proxy: z
      .enum(['basic', 'auto'])
      .meta({
        description: 'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
      })
      .exactOptional(),
    origin: z
      .string()
      .default('api')
      .meta({ description: 'Origin identifier for analytics and logging.' })
      .exactOptional(),
    integration: z
      .string()
      .nullable()
      .meta({ description: 'Optional integration identifier.' })
      .exactOptional(),
    auditMetadata: AuditMetadataSchema.exactOptional(),
    zeroDataRetention: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
      })
      .exactOptional(),
  })
  .meta({ description: 'Optional parse options sent as JSON in the multipart `options` field.' })

export type ParseOptions = z.infer<typeof ParseOptionsSchema>

export const DiscoveredToolSchema = z
  .looseObject({
    id: z
      .string()
      .meta({
        description:
          "The tool's identifier, formatted as `provider/capability`. Omitted when `toolDetail` is `compact`.",
      })
      .exactOptional(),
    provider: z.string().meta({ description: 'The catalogued provider.' }),
    capability: z.string().meta({ description: 'The provider-relative capability.' }),
    name: z
      .string()
      .meta({
        description: 'Human-readable name of the tool. Omitted when `toolDetail` is `compact`.',
      })
      .exactOptional(),
    description: z
      .string()
      .meta({ description: 'Human-readable description of what the tool does.' }),
    creditsCost: z
      .int()
      .min(0)
      .meta({
        description:
          'Credits charged per execution of this tool. Omitted when `toolDetail` is `compact`.',
      })
      .exactOptional(),
    perRecord: z
      .boolean()
      .meta({
        description:
          'Whether `creditsCost` is charged per record returned rather than per call. Omitted when `toolDetail` is `compact`.',
      })
      .exactOptional(),
    options: z
      .array(
        z.looseObject({
          name: z.string().meta({ description: 'The option name.' }).exactOptional(),
          type: z.string().meta({ description: "The option's data type." }).exactOptional(),
        }),
      )
      .meta({
        description: "The capability's accepted options. Present only when `toolDetail` is `full`.",
      })
      .exactOptional(),
    response: z
      .looseObject({
        about: z
          .string()
          .meta({ description: 'Human-readable description of the response payload.' })
          .exactOptional(),
        key: z
          .string()
          .meta({
            description: 'The key under which the primary payload is returned, when applicable.',
          })
          .exactOptional(),
        fields: z
          .array(z.any())
          .meta({ description: "The response's documented fields." })
          .exactOptional(),
      })
      .meta({
        description:
          "Description of the shape of a successful response's `data`. Present only when `toolDetail` is `full`.",
      })
      .exactOptional(),
    matchedBy: z
      .array(z.enum(['semantic', 'domain']))
      .meta({ description: 'Why this tool was surfaced. Omitted when `toolDetail` is `compact`.' })
      .exactOptional(),
    matchedUrls: z
      .array(z.string())
      .meta({
        description:
          'URLs whose domain matched this tool, when matched by domain. Omitted when `toolDetail` is `compact`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A catalogued provider tool discovered via Alexandria, semantic search, or domain matching. The `toolDetail` request parameter sets which fields appear: `compact` returns only `provider`, `capability`, and `description`; `summary` adds the other fields except `options` and `response`; `full` also adds `options`, `response`, and `examples`.',
  })

export type DiscoveredTool = z.infer<typeof DiscoveredToolSchema>

export const ScrapeResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  data: z
    .object({
      markdown: z.string().exactOptional(),
      pages: z
        .array(
          z.object({
            pageNumber: z
              .int()
              .meta({ description: '1-based physical PDF page number.' })
              .exactOptional(),
            markdown: z.string().exactOptional(),
          }),
        )
        .nullable()
        .meta({
          description:
            'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
        })
        .exactOptional(),
      blocks: z
        .array(
          z.object({
            pageNumber: z
              .int()
              .meta({ description: '1-based physical PDF page number.' })
              .exactOptional(),
            width: z
              .number()
              .nullable()
              .meta({
                description:
                  'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
              })
              .exactOptional(),
            height: z
              .number()
              .nullable()
              .meta({
                description: 'Page render height in px. Null for pages that never rendered.',
              })
              .exactOptional(),
            status: z
              .string()
              .meta({ description: 'Page-level rollup: ok | partial | failed.' })
              .exactOptional(),
            items: z
              .array(
                z.object({
                  id: z
                    .string()
                    .meta({
                      description: 'Stable within a response: p<page>.b<index in reading order>.',
                    })
                    .exactOptional(),
                  type: z
                    .string()
                    .meta({
                      description:
                        'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                    })
                    .exactOptional(),
                  label: z
                    .string()
                    .nullable()
                    .meta({
                      description: 'Raw layout-model label, passthrough for forward compatibility.',
                    })
                    .exactOptional(),
                  bbox: z
                    .array(z.number())
                    .length(4)
                    .nullable()
                    .meta({
                      description:
                        '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                    })
                    .exactOptional(),
                  content: z
                    .string()
                    .meta({
                      description:
                        'Markdown fragment this block contributed to the document markdown.',
                    })
                    .exactOptional(),
                  markdownSpan: z
                    .array(z.int())
                    .length(2)
                    .nullable()
                    .meta({
                      description:
                        "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                    })
                    .exactOptional(),
                  readingOrder: z.int().exactOptional(),
                  source: z
                    .string()
                    .nullable()
                    .meta({
                      description:
                        'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                    })
                    .exactOptional(),
                  confidence: z
                    .object({
                      layout: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                        })
                        .exactOptional(),
                      ocr: z
                        .number()
                        .nullable()
                        .meta({
                          description:
                            'Text confidence when the source path provides one; null otherwise.',
                        })
                        .exactOptional(),
                    })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          }),
        )
        .nullable()
        .meta({
          description:
            'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
        })
        .exactOptional(),
      summary: z
        .string()
        .nullable()
        .meta({ description: 'Summary of the page if `summary` is in `formats`' })
        .exactOptional(),
      html: z
        .string()
        .nullable()
        .meta({
          description:
            'Cleaned HTML of the page if `html` is in `formats`. Removes `<script>`, `<style>`, `<noscript>`, `<meta>`, and `<head>` tags; converts relative URLs to absolute; resolves responsive image `srcset` to the largest version. Respects `onlyMainContent`, `includeTags`, and `excludeTags` filters.',
        })
        .exactOptional(),
      rawHtml: z
        .string()
        .nullable()
        .meta({
          description:
            'The exact, unmodified HTML as received from the page if `rawHtml` is in `formats`. No cleaning or filtering is applied.',
        })
        .exactOptional(),
      rawBase64: z
        .string()
        .nullable()
        .meta({
          description:
            'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
        })
        .exactOptional(),
      screenshot: z
        .string()
        .nullable()
        .meta({
          description:
            'Screenshot of the page if `screenshot` is in `formats`. Screenshots expire after 24 hours and can no longer be downloaded.',
        })
        .exactOptional(),
      audio: z
        .string()
        .nullable()
        .meta({
          description:
            'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
        })
        .exactOptional(),
      video: z
        .string()
        .nullable()
        .meta({
          description:
            'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
        })
        .exactOptional(),
      answer: z
        .string()
        .nullable()
        .meta({
          description:
            'Natural-language answer to the question supplied via the `question` format. Only present if a `question` format object was included in `formats`.',
        })
        .exactOptional(),
      highlights: z
        .string()
        .nullable()
        .meta({
          description:
            'Relevant source text selected by the `highlights` format. Only present if a `highlights` format object was included in `formats`.',
        })
        .exactOptional(),
      links: z
        .array(z.string())
        .meta({ description: 'List of links on the page if `links` is in `formats`' })
        .exactOptional(),
      attributes: z
        .array(
          z.object({
            selector: z.string().exactOptional(),
            attribute: z.string().exactOptional(),
            values: z.array(z.string()).exactOptional(),
          }),
        )
        .meta({
          description:
            'Attribute values extracted by the `attributes` format. Only present if an `attributes` format object was included in `formats`.',
        })
        .exactOptional(),
      actions: z
        .object({
          screenshots: z
            .array(z.url())
            .meta({
              description: 'Screenshot URLs, in the same order as the screenshot actions provided.',
            })
            .exactOptional(),
          scrapes: z
            .array(z.object({ url: z.string().exactOptional(), html: z.string().exactOptional() }))
            .meta({
              description: 'Scrape contents, in the same order as the scrape actions provided.',
            })
            .exactOptional(),
          javascriptReturns: z
            .array(z.object({ type: z.string().exactOptional(), value: z.any().exactOptional() }))
            .meta({
              description:
                'JavaScript return values, in the same order as the executeJavascript actions provided.',
            })
            .exactOptional(),
          pdfs: z
            .array(z.string())
            .meta({ description: 'PDFs generated, in the same order as the pdf actions provided.' })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'Results of the actions specified in the `actions` parameter. Only present if the `actions` parameter was provided in the request',
        })
        .exactOptional(),
      metadata: z
        .object({
          title: z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description: 'Title extracted from the page, can be a string or array of strings',
            })
            .exactOptional(),
          description: z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description:
                'Description extracted from the page, can be a string or array of strings',
            })
            .exactOptional(),
          language: z
            .xor([z.string(), z.array(z.string())])
            .nullable()
            .meta({
              description: 'Language extracted from the page, can be a string or array of strings',
            })
            .exactOptional(),
          sourceURL: z
            .url()
            .meta({
              description:
                "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
            })
            .exactOptional(),
          url: z
            .url()
            .meta({
              description: 'The final URL of the page after all redirects have been followed.',
            })
            .exactOptional(),
          keywords: z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description: 'Keywords extracted from the page, can be a string or array of strings',
            })
            .exactOptional(),
          ogLocaleAlternate: z
            .array(z.string())
            .meta({ description: 'Alternative locales for the page' })
            .exactOptional(),
          '<any other metadata> ': z
            .xor([z.string(), z.array(z.string())])
            .meta({
              description:
                'Other metadata extracted from HTML, can be a string or array of strings',
            })
            .exactOptional(),
          statusCode: z.int().meta({ description: 'The status code of the page' }).exactOptional(),
          numPages: z
            .int()
            .meta({
              description:
                'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
            })
            .exactOptional(),
          totalPages: z
            .int()
            .meta({
              description:
                "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
            })
            .exactOptional(),
          contentType: z
            .string()
            .meta({
              description:
                'The content type (MIME type) of the page, e.g. text/html, application/pdf',
            })
            .exactOptional(),
          error: z
            .string()
            .nullable()
            .meta({ description: 'The error message of the page' })
            .exactOptional(),
          concurrencyLimited: z
            .boolean()
            .meta({
              description: 'Whether this scrape was throttled due to team concurrency limits',
            })
            .exactOptional(),
          concurrencyQueueDurationMs: z
            .number()
            .meta({
              description:
                'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
            })
            .exactOptional(),
          provider: z
            .object({
              id: z
                .string()
                .meta({ description: 'The provider that returned the data.' })
                .exactOptional(),
              creditsCost: z
                .int()
                .meta({ description: 'What that access cost, in credits.' })
                .exactOptional(),
              steps: z
                .array(
                  z.object({
                    provider: z.string().exactOptional(),
                    status: z.enum(['matched', 'not_found', 'error']).exactOptional(),
                    creditsCost: z.int().exactOptional(),
                  }),
                )
                .meta({ description: 'Each provider tried, in order.' })
                .exactOptional(),
            })
            .meta({ description: 'Set when a third-party data provider served the URL.' })
            .exactOptional(),
        })
        .exactOptional(),
      warning: z
        .string()
        .nullable()
        .meta({
          description:
            'Can be displayed when using LLM Extraction. Warning message will let you know any issues with the extraction.',
        })
        .exactOptional(),
      changeTracking: z
        .object({
          previousScrapeAt: z.iso
            .datetime({ offset: true })
            .nullable()
            .meta({
              description:
                'The timestamp of the previous scrape that the current page is being compared against. Null if no previous scrape exists.',
            })
            .exactOptional(),
          changeStatus: z
            .enum(['new', 'same', 'changed', 'removed'])
            .meta({
              description:
                "The result of the comparison between the two page versions. 'new' means this page did not exist before, 'same' means content has not changed, 'changed' means content has changed, 'removed' means the page was removed.",
            })
            .exactOptional(),
          visibility: z
            .enum(['visible', 'hidden'])
            .meta({
              description:
                "The visibility of the current page/URL. 'visible' means the URL was discovered through an organic route (links or sitemap), 'hidden' means the URL was discovered through memory from previous crawls.",
            })
            .exactOptional(),
          diff: z
            .string()
            .nullable()
            .meta({
              description:
                "Git-style diff of changes when using 'git-diff' mode. Only present when the mode is set to 'git-diff'.",
            })
            .exactOptional(),
          json: z
            .object({})
            .nullable()
            .meta({
              description:
                "JSON comparison results when using 'json' mode. Only present when the mode is set to 'json'. This will emit a list of all the keys and their values from the `previous` and `current` scrapes based on the type defined in the `schema`. Example [here](/features/change-tracking)",
            })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'Change tracking information if `changeTracking` is in `formats`. Only present when the `changeTracking` format is requested.',
        })
        .exactOptional(),
      branding: z
        .object({
          colorScheme: z
            .enum(['light', 'dark'])
            .meta({ description: 'The detected color scheme of the page.' })
            .exactOptional(),
          logo: z
            .string()
            .nullable()
            .meta({ description: 'URL of the primary logo.' })
            .exactOptional(),
          colors: z
            .object({
              primary: z
                .string()
                .meta({ description: 'Primary brand color (hex).' })
                .exactOptional(),
              secondary: z
                .string()
                .meta({ description: 'Secondary brand color (hex).' })
                .exactOptional(),
              accent: z.string().meta({ description: 'Accent color (hex).' }).exactOptional(),
              background: z
                .string()
                .meta({ description: 'Background color (hex).' })
                .exactOptional(),
              textPrimary: z
                .string()
                .meta({ description: 'Primary text color (hex).' })
                .exactOptional(),
              textSecondary: z
                .string()
                .meta({ description: 'Secondary text color (hex).' })
                .exactOptional(),
              link: z.string().meta({ description: 'Link color (hex).' }).exactOptional(),
              success: z
                .string()
                .meta({ description: 'Success/positive color (hex).' })
                .exactOptional(),
              warning: z.string().meta({ description: 'Warning color (hex).' }).exactOptional(),
              error: z.string().meta({ description: 'Error/danger color (hex).' }).exactOptional(),
            })
            .nullable()
            .meta({ description: 'Brand colors extracted from the page.' })
            .exactOptional(),
          fonts: z
            .array(
              z.object({
                family: z.string().meta({ description: 'Font family name.' }).exactOptional(),
              }),
            )
            .nullable()
            .meta({ description: 'Array of font families used on the page.' })
            .exactOptional(),
          typography: z
            .object({
              fontFamilies: z
                .object({
                  primary: z.string().meta({ description: 'Primary font family.' }).exactOptional(),
                  heading: z.string().meta({ description: 'Heading font family.' }).exactOptional(),
                  code: z
                    .string()
                    .meta({ description: 'Code/monospace font family.' })
                    .exactOptional(),
                })
                .meta({ description: 'Font families by role.' })
                .exactOptional(),
              fontSizes: z
                .object({
                  h1: z.string().exactOptional(),
                  h2: z.string().exactOptional(),
                  h3: z.string().exactOptional(),
                  body: z.string().exactOptional(),
                })
                .meta({ description: 'Font sizes for different text levels.' })
                .exactOptional(),
              fontWeights: z
                .object({
                  light: z.int().exactOptional(),
                  regular: z.int().exactOptional(),
                  medium: z.int().exactOptional(),
                  bold: z.int().exactOptional(),
                })
                .meta({ description: 'Font weight definitions.' })
                .exactOptional(),
              lineHeights: z
                .object({ heading: z.string().exactOptional(), body: z.string().exactOptional() })
                .meta({ description: 'Line height values for different text types.' })
                .exactOptional(),
            })
            .nullable()
            .meta({ description: 'Detailed typography information.' })
            .exactOptional(),
          spacing: z
            .object({
              baseUnit: z
                .int()
                .meta({ description: 'Base spacing unit in pixels.' })
                .exactOptional(),
              borderRadius: z
                .string()
                .meta({ description: 'Default border radius.' })
                .exactOptional(),
              padding: z.object({}).meta({ description: 'Padding values.' }).exactOptional(),
              margins: z.object({}).meta({ description: 'Margin values.' }).exactOptional(),
            })
            .nullable()
            .meta({ description: 'Spacing and layout information.' })
            .exactOptional(),
          components: z
            .object({
              buttonPrimary: z
                .object({
                  background: z.string().exactOptional(),
                  textColor: z.string().exactOptional(),
                  borderRadius: z.string().exactOptional(),
                })
                .meta({ description: 'Primary button styles.' })
                .exactOptional(),
              buttonSecondary: z
                .object({
                  background: z.string().exactOptional(),
                  textColor: z.string().exactOptional(),
                  borderColor: z.string().exactOptional(),
                  borderRadius: z.string().exactOptional(),
                })
                .meta({ description: 'Secondary button styles.' })
                .exactOptional(),
              input: z.object({}).meta({ description: 'Input field styles.' }).exactOptional(),
            })
            .nullable()
            .meta({ description: 'UI component styles.' })
            .exactOptional(),
          icons: z
            .object({})
            .nullable()
            .meta({ description: 'Icon style information.' })
            .exactOptional(),
          images: z
            .object({
              logo: z.string().meta({ description: 'Logo image URL.' }).exactOptional(),
              favicon: z.string().meta({ description: 'Favicon URL.' }).exactOptional(),
              ogImage: z.string().meta({ description: 'Open Graph image URL.' }).exactOptional(),
            })
            .nullable()
            .meta({ description: 'Brand images.' })
            .exactOptional(),
          animations: z
            .object({})
            .nullable()
            .meta({ description: 'Animation and transition settings.' })
            .exactOptional(),
          layout: z
            .object({})
            .nullable()
            .meta({ description: 'Layout configuration (grid, header/footer heights).' })
            .exactOptional(),
          personality: z
            .object({})
            .nullable()
            .meta({ description: 'Brand personality traits (tone, energy, target audience).' })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'Branding information extracted from the page if `branding` is in `formats`. Includes colors, fonts, typography, spacing, components, and more.',
        })
        .exactOptional(),
      product: z
        .object({
          title: z.string().meta({ description: 'The product title.' }),
          brand: z
            .string()
            .meta({ description: 'The product brand or manufacturer.' })
            .exactOptional(),
          category: z
            .string()
            .meta({
              description:
                "The product category, optionally as a breadcrumb path (e.g. 'Electronics > Audio > Headphones').",
            })
            .exactOptional(),
          url: z.string().meta({ description: 'The canonical URL of the product page.' }),
          description: z.string().meta({ description: 'The product description.' }).exactOptional(),
          variants: z
            .array(
              z.object({
                id: z.string().meta({ description: 'The variant identifier.' }).exactOptional(),
                sku: z.string().meta({ description: 'The variant SKU.' }).exactOptional(),
                title: z.string().meta({ description: 'The variant title.' }).exactOptional(),
                values: z
                  .record(z.string(), z.string())
                  .meta({ description: 'The variant option values (e.g. { "color": "Black" }).' })
                  .exactOptional(),
                price: z
                  .object({
                    amount: z.number().meta({ description: 'The numeric price amount.' }),
                    currency: z
                      .string()
                      .meta({ description: "The ISO 4217 currency code (e.g. 'USD')." })
                      .exactOptional(),
                    formatted: z
                      .string()
                      .meta({ description: "The price formatted for display (e.g. '$199.99')." })
                      .exactOptional(),
                  })
                  .meta({ description: 'The current price of the variant.' })
                  .exactOptional(),
                sale: z
                  .object({
                    originalPrice: z
                      .object({
                        amount: z.number().meta({ description: 'The numeric price amount.' }),
                        currency: z
                          .string()
                          .meta({ description: "The ISO 4217 currency code (e.g. 'USD')." })
                          .exactOptional(),
                        formatted: z
                          .string()
                          .meta({
                            description: "The price formatted for display (e.g. '$249.99').",
                          })
                          .exactOptional(),
                      })
                      .meta({ description: 'The original (pre-discount) price of the variant.' }),
                  })
                  .meta({
                    description:
                      'Sale/discount information for the variant, present when the variant is discounted.',
                  })
                  .exactOptional(),
                availability: z
                  .object({
                    inStock: z
                      .boolean()
                      .nullable()
                      .meta({
                        description:
                          'true when the page says the variant is in stock, false when it says it is out of stock, and null when the page does not state stock.',
                      }),
                    text: z
                      .string()
                      .meta({ description: "Human-readable availability text (e.g. 'In Stock')." })
                      .exactOptional(),
                  })
                  .meta({
                    description: 'The availability of the variant. Always present on a variant.',
                  }),
                images: z
                  .array(
                    z.object({
                      url: z.string().meta({ description: 'Image URL.' }),
                      alt: z
                        .string()
                        .meta({ description: 'Alternative text for the image.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Variant images.' })
                  .exactOptional(),
              }),
            )
            .meta({ description: 'Product variants (e.g. different colors or sizes).' }),
        })
        .nullable()
        .meta({
          description:
            'Product information extracted from the page if `product` is in `formats`. Includes title, brand, category, description, and variants. Pricing, availability, and images live on each variant.',
        })
        .exactOptional(),
      menu: z
        .object({
          isMenu: z.boolean().meta({ description: 'Whether the page was identified as a menu.' }),
          confidence: z
            .number()
            .meta({ description: 'A confidence score between 0 and 1 for the menu extraction.' })
            .exactOptional(),
          merchant: z
            .object({
              name: z.string().meta({ description: 'The merchant name.' }),
              type: z
                .string()
                .meta({ description: "The merchant type (e.g. 'restaurant')." })
                .exactOptional(),
            })
            .meta({ description: 'The merchant the menu belongs to.' })
            .exactOptional(),
          currency: z
            .string()
            .meta({
              description:
                "The ISO 4217 currency code for the menu (e.g. 'USD'), reported only when the page sources it.",
            })
            .exactOptional(),
          sections: z
            .array(
              z.object({
                id: z.string().meta({ description: 'The section identifier.' }).exactOptional(),
                name: z.string().meta({ description: 'The section name.' }),
                description: z
                  .string()
                  .nullable()
                  .meta({ description: 'The section description.' })
                  .exactOptional(),
                items: z
                  .array(
                    z.object({
                      id: z.string().meta({ description: 'The item identifier.' }).exactOptional(),
                      name: z.string().meta({ description: 'The item name.' }),
                      description: z
                        .string()
                        .nullable()
                        .meta({ description: 'The item description.' })
                        .exactOptional(),
                      images: z
                        .array(
                          z.object({
                            url: z.string().meta({ description: 'Image URL.' }),
                            alt: z
                              .string()
                              .nullable()
                              .meta({ description: 'Alternative text for the image.' })
                              .exactOptional(),
                          }),
                        )
                        .meta({ description: 'Item images.' })
                        .exactOptional(),
                      price: z
                        .object({
                          amount: z.number().meta({ description: 'The numeric price amount.' }),
                          currency: z
                            .string()
                            .meta({ description: "The ISO 4217 currency code (e.g. 'USD')." })
                            .exactOptional(),
                          formatted: z
                            .string()
                            .meta({
                              description: "The price formatted for display (e.g. '$7.99').",
                            })
                            .exactOptional(),
                        })
                        .meta({ description: 'The price of the item.' })
                        .exactOptional(),
                      availability: z
                        .object({
                          inStock: z
                            .boolean()
                            .meta({ description: 'Whether the item is available.' }),
                          text: z
                            .string()
                            .nullable()
                            .meta({ description: 'Human-readable availability text.' })
                            .exactOptional(),
                        })
                        .meta({ description: 'The availability of the item.' })
                        .exactOptional(),
                      dietary: z
                        .array(z.string())
                        .meta({ description: "Dietary tags for the item (e.g. ['vegetarian'])." })
                        .exactOptional(),
                      calories: z
                        .number()
                        .nullable()
                        .meta({ description: "The item's calorie count." })
                        .exactOptional(),
                      optionGroups: z
                        .array(z.object({}))
                        .meta({ description: 'Option/modifier groups for the item.' })
                        .exactOptional(),
                      identifiers: z
                        .object({
                          merchantItemId: z
                            .string()
                            .meta({ description: "The merchant's own item ID." })
                            .exactOptional(),
                        })
                        .meta({ description: 'Merchant-specific identifiers for the item.' })
                        .exactOptional(),
                      url: z
                        .string()
                        .nullable()
                        .meta({ description: 'The canonical URL of the item.' })
                        .exactOptional(),
                      sourceUrl: z
                        .string()
                        .nullable()
                        .meta({ description: 'The URL the item was extracted from.' })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'The items in the section.' }),
              }),
            )
            .meta({ description: "Menu sections (e.g. 'Appetizers', 'Entrees')." }),
          sourceUrl: z
            .string()
            .nullable()
            .meta({ description: 'The URL the menu was extracted from.' })
            .exactOptional(),
        })
        .nullable()
        .meta({
          description:
            'Menu information extracted from the page if `menu` is in `formats`. Includes the merchant, currency, and a list of sections, where each section carries items with description, images, price, availability, dietary tags, calories, and option groups.',
        })
        .exactOptional(),
      tools: z
        .array(DiscoveredToolSchema)
        .nullable()
        .meta({
          description:
            "Tool contracts matched to the scraped page's domain. Present only when `domainTools` is `true` on the request. Requires Alexandria access and no zero data retention (403 otherwise); free.",
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type ScrapeResponse = z.infer<typeof ScrapeResponseSchema>

export const FindToolsOptionsSchema = z
  .object({
    query: z
      .string()
      .meta({
        description:
          'Natural-language description of the data you need. Returns tools that match by meaning.',
      })
      .exactOptional(),
    urls: z
      .array(z.url())
      .meta({
        description: 'Website URLs. Returns tools whose provider matches the domain of a URL.',
      })
      .exactOptional(),
    providers: z
      .array(z.string())
      .meta({ description: 'Provider IDs to browse, e.g. `particle`.' })
      .exactOptional(),
    categories: z
      .array(z.string())
      .meta({ description: 'Category IDs to browse.' })
      .exactOptional(),
    groups: z.array(z.string()).meta({ description: 'Group IDs to browse.' }).exactOptional(),
    capabilities: z
      .array(z.string())
      .meta({ description: 'Exact capability IDs to return.' })
      .exactOptional(),
    level: z
      .enum(['providers', 'groups', 'tools'])
      .meta({ description: 'The catalogue level to list in `items`.' })
      .exactOptional(),
    expand: z
      .array(z.enum(['options', 'response', 'examples']))
      .meta({
        description:
          'Contract parts to include on each tool. Use `["options", "response"]` for inputs and output shape, add `examples` for example payloads, or use `[]` for compact results.',
      })
      .exactOptional(),
    limit: z
      .int()
      .min(1)
      .meta({ description: 'Maximum number of items on the page.' })
      .exactOptional(),
    offset: z
      .int()
      .min(0)
      .meta({ description: 'Number of items to skip, for pagination.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Options for the Find Tools capability (`provider: firecrawl`, `capability: find-tools`) in an `alexandria` call. Find Tools is free and does not execute the tools it returns. All fields are optional. Selectors narrow the results.',
  })

export type FindToolsOptions = z.infer<typeof FindToolsOptionsSchema>

export const AlexandriaCallSchema = z
  .object({
    provider: z
      .string()
      .min(1)
      .max(200)
      .meta({ description: 'The catalogued provider to call, e.g. `fred`.' }),
    capability: z
      .string()
      .min(1)
      .max(200)
      .meta({
        description: 'The provider-relative capability to invoke, e.g. `series/observations`.',
      }),
    options: z
      .union([
        FindToolsOptionsSchema,
        z
          .any()
          .meta({ description: 'Options for any other capability, as its contract defines them.' }),
      ])
      .default({})
      .meta({
        description:
          'Capability-specific options passed through to the provider tool. For Find Tools (`provider: firecrawl`, `capability: find-tools`), use `FindToolsOptions`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A single provider tool to execute from the Alexandria catalogue.' })

export type AlexandriaCall = z.infer<typeof AlexandriaCallSchema>

export const FindToolsDataSchema = z
  .object({
    level: z
      .enum(['providers', 'groups', 'tools'])
      .meta({ description: 'The catalogue level of the items on this page.' }),
    items: z
      .array(
        z.looseObject({
          id: z.string().meta({ description: "The entry's identifier." }),
          name: z.string().meta({ description: 'Human-readable name of the entry.' }),
          next: AlexandriaCallSchema.meta({
            description: 'An `alexandria` call that returns more detail for this entry.',
          }).exactOptional(),
          execute: z
            .object({ provider: z.string(), capability: z.string() })
            .meta({
              description:
                'The `provider` and `capability` to put in an `alexandria` call to execute this tool.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Catalogue entries at `level`. At the `tools` level, each item also has the tool fields of `DiscoveredTool` (`provider`, `capability`, `description`, `creditsCost`, `perRecord`), plus `options` and `response` when `expand` asks for them.',
      }),
    total: z
      .int()
      .min(0)
      .meta({ description: 'Total number of entries that match the selectors.' }),
    next: AlexandriaCallSchema.nullable()
      .meta({
        description:
          'An `alexandria` call for the next page of this listing, or `null` on the last page.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'One page of the Alexandria catalogue, returned in `data.alexandria[].data` for a Find Tools call. The call costs 0 credits.',
  })

export type FindToolsData = z.infer<typeof FindToolsDataSchema>

export const AlexandriaResultSchema = z
  .xor([
    z.object({
      provider: z.string().meta({ description: 'The provider that was called.' }),
      capability: z.string().meta({ description: 'The capability that was invoked.' }),
      creditsCost: z.int().min(0).meta({ description: 'Credits charged for this call.' }),
      data: z
        .union([
          FindToolsDataSchema,
          z
            .any()
            .meta({
              description: 'The response of any other capability, as its contract defines it.',
            }),
        ])
        .meta({
          description:
            "The provider's response payload. For Find Tools (`provider: firecrawl`, `capability: find-tools`), this is a `FindToolsData` page.",
        }),
      records: z
        .int()
        .meta({ description: 'Number of records returned, when applicable.' })
        .exactOptional(),
      upstreamStatus: z
        .int()
        .meta({
          description: 'HTTP status code returned by the upstream provider, when applicable.',
        })
        .exactOptional(),
    }),
    z.object({
      provider: z.string().meta({ description: 'The provider that was called.' }).exactOptional(),
      capability: z
        .string()
        .meta({ description: 'The capability that was invoked.' })
        .exactOptional(),
      creditsCost: z
        .int()
        .default(0)
        .meta({ description: 'Always 0 for a failed call.' })
        .exactOptional(),
      error: z.object({
        code: z.string().meta({ description: 'Machine-readable error code for this call.' }),
        message: z.string().meta({ description: 'Human-readable error message for this call.' }),
        status: z
          .int()
          .meta({
            description: 'HTTP status code returned by the upstream provider, when applicable.',
          })
          .exactOptional(),
      }),
    }),
  ])
  .meta({
    description:
      'The outcome of one executed Alexandria call, returned in the same order as the request.',
  })

export type AlexandriaResult = z.infer<typeof AlexandriaResultSchema>

export const AlexandriaScrapeResponseSchema = z
  .object({
    success: z.boolean().meta({ examples: [true] }),
    scrape_id: z
      .string()
      .meta({
        description:
          'Identifier for this request. A completed request replays the same response and `scrape_id` when retried with the same `x-request-id`.',
      }),
    data: z.object({
      alexandria: z
        .array(AlexandriaResultSchema)
        .meta({
          description:
            'Results for each requested Alexandria call, in the same order as the request.',
        }),
      creditsCost: z.int().meta({ description: 'Sum of `creditsCost` across successful items.' }),
    }),
  })
  .meta({
    description:
      'Response returned when the request executed Alexandria provider tools instead of scraping a URL.',
  })

export type AlexandriaScrapeResponse = z.infer<typeof AlexandriaScrapeResponseSchema>

export const CrawlStatusResponseObjSchema = z.object({
  status: z
    .string()
    .meta({
      description: 'The current status of the crawl. Can be `scraping`, `completed`, or `failed`.',
    })
    .exactOptional(),
  total: z
    .int()
    .meta({ description: 'The total number of pages that were attempted to be crawled.' })
    .exactOptional(),
  completed: z
    .int()
    .meta({ description: 'The number of pages that have been successfully crawled.' })
    .exactOptional(),
  creditsUsed: z
    .int()
    .meta({ description: 'The number of credits used for the crawl.' })
    .exactOptional(),
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the crawl will expire.' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the crawl was started.' })
    .exactOptional(),
  completedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the crawl finished. Present only when the crawl is in a terminal state (`completed`, `failed`, or `cancelled`).',
    })
    .exactOptional(),
  duration: z
    .number()
    .meta({
      description:
        'Crawl duration in seconds. For terminal crawls, this is the elapsed time from `createdAt` to `completedAt`. For in-progress crawls, it is the elapsed time from `createdAt` to now.',
    })
    .exactOptional(),
  next: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL to retrieve the next 10MB of data. Returned if the crawl is not completed or if the response is larger than 10MB.',
    })
    .exactOptional(),
  data: z
    .array(
      z.object({
        markdown: z.string().exactOptional(),
        pages: z
          .array(
            z.object({
              pageNumber: z
                .int()
                .meta({ description: '1-based physical PDF page number.' })
                .exactOptional(),
              markdown: z.string().exactOptional(),
            }),
          )
          .nullable()
          .meta({
            description:
              'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
          })
          .exactOptional(),
        blocks: z
          .array(
            z.object({
              pageNumber: z
                .int()
                .meta({ description: '1-based physical PDF page number.' })
                .exactOptional(),
              width: z
                .number()
                .nullable()
                .meta({
                  description:
                    'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                })
                .exactOptional(),
              height: z
                .number()
                .nullable()
                .meta({
                  description: 'Page render height in px. Null for pages that never rendered.',
                })
                .exactOptional(),
              status: z
                .string()
                .meta({ description: 'Page-level rollup: ok | partial | failed.' })
                .exactOptional(),
              items: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({
                        description: 'Stable within a response: p<page>.b<index in reading order>.',
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                      })
                      .exactOptional(),
                    label: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Raw layout-model label, passthrough for forward compatibility.',
                      })
                      .exactOptional(),
                    bbox: z
                      .array(z.number())
                      .length(4)
                      .nullable()
                      .meta({
                        description:
                          '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                      })
                      .exactOptional(),
                    content: z
                      .string()
                      .meta({
                        description:
                          'Markdown fragment this block contributed to the document markdown.',
                      })
                      .exactOptional(),
                    markdownSpan: z
                      .array(z.int())
                      .length(2)
                      .nullable()
                      .meta({
                        description:
                          "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                      })
                      .exactOptional(),
                    readingOrder: z.int().exactOptional(),
                    source: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                      })
                      .exactOptional(),
                    confidence: z
                      .object({
                        layout: z
                          .number()
                          .nullable()
                          .meta({
                            description:
                              'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                          })
                          .exactOptional(),
                        ocr: z
                          .number()
                          .nullable()
                          .meta({
                            description:
                              'Text confidence when the source path provides one; null otherwise.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .nullable()
          .meta({
            description:
              'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
          })
          .exactOptional(),
        html: z
          .string()
          .nullable()
          .meta({ description: 'HTML version of the content on page if `includeHtml`  is true' })
          .exactOptional(),
        rawHtml: z
          .string()
          .nullable()
          .meta({ description: 'Raw HTML content of the page if `includeRawHtml`  is true' })
          .exactOptional(),
        rawBase64: z
          .string()
          .nullable()
          .meta({
            description:
              'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
          })
          .exactOptional(),
        links: z
          .array(z.string())
          .meta({ description: 'List of links on the page if `includeLinks` is true' })
          .exactOptional(),
        screenshot: z
          .string()
          .nullable()
          .meta({ description: 'Screenshot of the page if `includeScreenshot` is true' })
          .exactOptional(),
        metadata: z
          .object({
            title: z
              .xor([z.string(), z.array(z.string())])
              .meta({
                description: 'Title extracted from the page, can be a string or array of strings',
              })
              .exactOptional(),
            description: z
              .xor([z.string(), z.array(z.string())])
              .meta({
                description:
                  'Description extracted from the page, can be a string or array of strings',
              })
              .exactOptional(),
            language: z
              .xor([z.string(), z.array(z.string())])
              .nullable()
              .meta({
                description:
                  'Language extracted from the page, can be a string or array of strings',
              })
              .exactOptional(),
            sourceURL: z
              .url()
              .meta({
                description:
                  "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
              })
              .exactOptional(),
            url: z
              .url()
              .meta({
                description: 'The final URL of the page after all redirects have been followed.',
              })
              .exactOptional(),
            keywords: z
              .xor([z.string(), z.array(z.string())])
              .meta({
                description:
                  'Keywords extracted from the page, can be a string or array of strings',
              })
              .exactOptional(),
            ogLocaleAlternate: z
              .array(z.string())
              .meta({ description: 'Alternative locales for the page' })
              .exactOptional(),
            '<any other metadata> ': z.string().exactOptional(),
            statusCode: z
              .int()
              .meta({ description: 'The status code of the page' })
              .exactOptional(),
            numPages: z
              .int()
              .meta({
                description:
                  'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
              })
              .exactOptional(),
            totalPages: z
              .int()
              .meta({
                description:
                  "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
              })
              .exactOptional(),
            error: z
              .string()
              .nullable()
              .meta({ description: 'The error message of the page' })
              .exactOptional(),
            concurrencyLimited: z
              .boolean()
              .meta({
                description: 'Whether this scrape was throttled due to team concurrency limits',
              })
              .exactOptional(),
            concurrencyQueueDurationMs: z
              .number()
              .meta({
                description:
                  'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'The data of the crawl.' })
    .exactOptional(),
})

export type CrawlStatusResponseObj = z.infer<typeof CrawlStatusResponseObjSchema>

export const CrawlErrorsResponseObjSchema = z.object({
  errors: z
    .array(
      z.object({
        id: z.string().exactOptional(),
        timestamp: z
          .string()
          .nullable()
          .meta({ description: 'ISO timestamp of failure' })
          .exactOptional(),
        url: z.string().meta({ description: 'Scraped URL' }).exactOptional(),
        error: z.string().meta({ description: 'Error message' }).exactOptional(),
      }),
    )
    .meta({ description: 'Errored scrape jobs and error details' })
    .exactOptional(),
  robotsBlocked: z
    .array(z.string())
    .meta({
      description: 'List of URLs that were attempted in scraping but were blocked by robots.txt',
    })
    .exactOptional(),
})

export type CrawlErrorsResponseObj = z.infer<typeof CrawlErrorsResponseObjSchema>

export const BatchScrapeStatusResponseObjSchema = z.object({
  status: z
    .string()
    .meta({
      description:
        'The current status of the batch scrape. Can be `scraping`, `completed`, or `failed`.',
    })
    .exactOptional(),
  total: z
    .int()
    .meta({ description: 'The total number of pages that were attempted to be scraped.' })
    .exactOptional(),
  completed: z
    .int()
    .meta({ description: 'The number of pages that have been successfully scraped.' })
    .exactOptional(),
  creditsUsed: z
    .int()
    .meta({ description: 'The number of credits used for the batch scrape.' })
    .exactOptional(),
  expiresAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the batch scrape will expire.' })
    .exactOptional(),
  createdAt: z.iso
    .datetime({ offset: true })
    .meta({ description: 'The date and time when the batch scrape was started.' })
    .exactOptional(),
  completedAt: z.iso
    .datetime({ offset: true })
    .meta({
      description:
        'The date and time when the batch scrape finished. Present only when the batch scrape is in a terminal state (`completed`, `failed`, or `cancelled`).',
    })
    .exactOptional(),
  duration: z
    .number()
    .meta({
      description:
        'Batch scrape duration in seconds. For terminal batch scrapes, this is the elapsed time from `createdAt` to `completedAt`. For in-progress batch scrapes, it is the elapsed time from `createdAt` to now.',
    })
    .exactOptional(),
  next: z
    .string()
    .nullable()
    .meta({
      description:
        'The URL to retrieve the next 10MB of data. Returned if the batch scrape is not completed or if the response is larger than 10MB.',
    })
    .exactOptional(),
  data: z
    .array(
      z.object({
        markdown: z.string().exactOptional(),
        pages: z
          .array(
            z.object({
              pageNumber: z
                .int()
                .meta({ description: '1-based physical PDF page number.' })
                .exactOptional(),
              markdown: z.string().exactOptional(),
            }),
          )
          .nullable()
          .meta({
            description:
              'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
          })
          .exactOptional(),
        blocks: z
          .array(
            z.object({
              pageNumber: z
                .int()
                .meta({ description: '1-based physical PDF page number.' })
                .exactOptional(),
              width: z
                .number()
                .nullable()
                .meta({
                  description:
                    'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
                })
                .exactOptional(),
              height: z
                .number()
                .nullable()
                .meta({
                  description: 'Page render height in px. Null for pages that never rendered.',
                })
                .exactOptional(),
              status: z
                .string()
                .meta({ description: 'Page-level rollup: ok | partial | failed.' })
                .exactOptional(),
              items: z
                .array(
                  z.object({
                    id: z
                      .string()
                      .meta({
                        description: 'Stable within a response: p<page>.b<index in reading order>.',
                      })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({
                        description:
                          'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                      })
                      .exactOptional(),
                    label: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Raw layout-model label, passthrough for forward compatibility.',
                      })
                      .exactOptional(),
                    bbox: z
                      .array(z.number())
                      .length(4)
                      .nullable()
                      .meta({
                        description:
                          '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                      })
                      .exactOptional(),
                    content: z
                      .string()
                      .meta({
                        description:
                          'Markdown fragment this block contributed to the document markdown.',
                      })
                      .exactOptional(),
                    markdownSpan: z
                      .array(z.int())
                      .length(2)
                      .nullable()
                      .meta({
                        description:
                          "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                      })
                      .exactOptional(),
                    readingOrder: z.int().exactOptional(),
                    source: z
                      .string()
                      .nullable()
                      .meta({
                        description:
                          'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                      })
                      .exactOptional(),
                    confidence: z
                      .object({
                        layout: z
                          .number()
                          .nullable()
                          .meta({
                            description:
                              'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                          })
                          .exactOptional(),
                        ocr: z
                          .number()
                          .nullable()
                          .meta({
                            description:
                              'Text confidence when the source path provides one; null otherwise.',
                          })
                          .exactOptional(),
                      })
                      .exactOptional(),
                  }),
                )
                .exactOptional(),
            }),
          )
          .nullable()
          .meta({
            description:
              'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
          })
          .exactOptional(),
        html: z
          .string()
          .nullable()
          .meta({ description: 'HTML version of the content on page if `includeHtml`  is true' })
          .exactOptional(),
        rawHtml: z
          .string()
          .nullable()
          .meta({ description: 'Raw HTML content of the page if `includeRawHtml`  is true' })
          .exactOptional(),
        rawBase64: z
          .string()
          .nullable()
          .meta({
            description:
              'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
          })
          .exactOptional(),
        links: z
          .array(z.string())
          .meta({ description: 'List of links on the page if `includeLinks` is true' })
          .exactOptional(),
        screenshot: z
          .string()
          .nullable()
          .meta({ description: 'Screenshot of the page if `includeScreenshot` is true' })
          .exactOptional(),
        metadata: z
          .object({
            title: z
              .xor([z.string(), z.array(z.string())])
              .meta({
                description: 'Title extracted from the page, can be a string or array of strings',
              })
              .exactOptional(),
            description: z
              .xor([z.string(), z.array(z.string())])
              .meta({
                description:
                  'Description extracted from the page, can be a string or array of strings',
              })
              .exactOptional(),
            language: z
              .xor([z.string(), z.array(z.string())])
              .nullable()
              .meta({
                description:
                  'Language extracted from the page, can be a string or array of strings',
              })
              .exactOptional(),
            sourceURL: z
              .url()
              .meta({
                description:
                  "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
              })
              .exactOptional(),
            url: z
              .url()
              .meta({
                description: 'The final URL of the page after all redirects have been followed.',
              })
              .exactOptional(),
            keywords: z
              .xor([z.string(), z.array(z.string())])
              .meta({
                description:
                  'Keywords extracted from the page, can be a string or array of strings',
              })
              .exactOptional(),
            ogLocaleAlternate: z
              .array(z.string())
              .meta({ description: 'Alternative locales for the page' })
              .exactOptional(),
            '<any other metadata> ': z.string().exactOptional(),
            statusCode: z
              .int()
              .meta({ description: 'The status code of the page' })
              .exactOptional(),
            numPages: z
              .int()
              .meta({
                description:
                  'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
              })
              .exactOptional(),
            totalPages: z
              .int()
              .meta({
                description:
                  "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
              })
              .exactOptional(),
            error: z
              .string()
              .nullable()
              .meta({ description: 'The error message of the page' })
              .exactOptional(),
            concurrencyLimited: z
              .boolean()
              .meta({
                description: 'Whether this scrape was throttled due to team concurrency limits',
              })
              .exactOptional(),
            concurrencyQueueDurationMs: z
              .number()
              .meta({
                description:
                  'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .meta({ description: 'The data of the batch scrape.' })
    .exactOptional(),
})

export type BatchScrapeStatusResponseObj = z.infer<typeof BatchScrapeStatusResponseObjSchema>

export const CrawlResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  url: z.url().exactOptional(),
})

export type CrawlResponse = z.infer<typeof CrawlResponseSchema>

export const BatchScrapeResponseObjSchema = z.object({
  success: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  url: z.url().exactOptional(),
  invalidURLs: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
    })
    .exactOptional(),
})

export type BatchScrapeResponseObj = z.infer<typeof BatchScrapeResponseObjSchema>

export const MapResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  links: z
    .array(
      z.object({
        url: z.url(),
        title: z
          .string()
          .meta({ description: 'The title of the page, if available.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'A description of the page, if available.' })
          .exactOptional(),
      }),
    )
    .exactOptional(),
})

export type MapResponse = z.infer<typeof MapResponseSchema>

export const ExtractResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  id: z.string().exactOptional(),
  invalidURLs: z
    .array(z.string())
    .nullable()
    .meta({
      description:
        'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
    })
    .exactOptional(),
})

export type ExtractResponse = z.infer<typeof ExtractResponseSchema>

export const ExtractStatusResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  data: z.object({}).exactOptional(),
  status: z
    .enum(['completed', 'processing', 'failed', 'cancelled'])
    .meta({ description: 'The current status of the extract job' })
    .exactOptional(),
  expiresAt: z.iso.datetime({ offset: true }).exactOptional(),
  tokensUsed: z
    .int()
    .meta({
      description:
        'The number of tokens used by the extract job. Only available if the job is completed.',
    })
    .exactOptional(),
})

export type ExtractStatusResponse = z.infer<typeof ExtractStatusResponseSchema>

export const SearchFeedbackRequestSchema = z
  .object({
    rating: z.enum(['good', 'partial', 'bad']),
    valuableSources: z
      .array(z.object({ url: z.url(), reason: z.string().max(1000).exactOptional() }))
      .max(50)
      .exactOptional(),
    missingContent: z
      .array(
        z.object({
          topic: z.string().min(1).max(200),
          description: z.string().max(2000).exactOptional(),
        }),
      )
      .max(20)
      .exactOptional(),
    querySuggestions: z.string().max(2000).exactOptional(),
    origin: z.string().default('api').exactOptional(),
    integration: z.string().nullable().exactOptional(),
  })
  .meta({
    description:
      "For 'good', include valuableSources. For 'partial', include valuableSources or missingContent. For 'bad', include missingContent or querySuggestions.",
  })

export type SearchFeedbackRequest = z.infer<typeof SearchFeedbackRequestSchema>

export const SupportAskRequestSchema = z.looseObject({
  question: z
    .string()
    .meta({ description: 'Question or issue for the support agent to diagnose.' }),
  rationale: z
    .string()
    .meta({ description: 'Optional context about what the end user is trying to accomplish.' })
    .exactOptional(),
})

export type SupportAskRequest = z.infer<typeof SupportAskRequestSchema>

export const SupportAskResponseSchema = z.object({
  answer: z.string().meta({ description: 'Diagnosis and recommended fix.' }).exactOptional(),
  confidence: z.enum(['high', 'medium', 'low']).exactOptional(),
  fixParameters: z
    .any()
    .nullable()
    .meta({ description: 'Machine-readable API parameters that may fix the issue.' })
    .exactOptional(),
  validation: z
    .any()
    .nullable()
    .meta({ description: 'Validation result when the support agent tested or attempted a fix.' })
    .exactOptional(),
  feedback: z
    .any()
    .nullable()
    .meta({ description: 'Present when the support agent is blocked or needs more information.' })
    .exactOptional(),
  durationMs: z
    .int()
    .meta({ description: 'Total support-agent execution time in milliseconds.' })
    .exactOptional(),
})

export type SupportAskResponse = z.infer<typeof SupportAskResponseSchema>

export const SupportProxyErrorResponseSchema = z.object({
  error: z.string().meta({ description: 'Support proxy or upstream error code.' }).exactOptional(),
})

export type SupportProxyErrorResponse = z.infer<typeof SupportProxyErrorResponseSchema>

export const ResearchIdMapSchema = z
  .record(z.string(), z.array(z.string()))
  .meta({
    description: 'Source identifiers grouped by namespace.',
    examples: [{ arxiv: ['2105.05233'] }],
  })

export type ResearchIdMap = z.infer<typeof ResearchIdMapSchema>

export const ResearchPaperSignalsSchema = z.object({
  structural: z.number().meta({ description: 'Raw structural graph signal.' }),
  semantic: z.number().meta({ description: 'Semantic score from the intent search.' }),
  articleRank: z.number().meta({ description: 'Structural expansion article-rank score.' }),
  seedOverlap: z
    .int()
    .min(0)
    .meta({ description: 'Number of distinct seeds connected to this candidate.' }),
})

export type ResearchPaperSignals = z.infer<typeof ResearchPaperSignalsSchema>

export const ResearchPaperResultSchema = z.object({
  paperId: z
    .string()
    .meta({ description: 'Canonical paper id, or web:<url> for SERP-discovered display results.' }),
  primaryId: z
    .string()
    .meta({
      description:
        'Preferred cite/fetch id such as arxiv:<id>, pmid:<id>, pmcid:<id>, or doi:<id>.',
    }),
  ids: ResearchIdMapSchema.exactOptional(),
  title: z.string(),
  abstract: z.string(),
  score: z.number(),
  signals: ResearchPaperSignalsSchema.exactOptional(),
})

export type ResearchPaperResult = z.infer<typeof ResearchPaperResultSchema>

export const ResearchPaperMetadataSchema = z.object({
  paperId: z.string().meta({ description: 'Canonical paper id.' }),
  ids: ResearchIdMapSchema.exactOptional(),
  title: z.string(),
  abstract: z.string(),
  authors: z.string().meta({ description: 'Comma-joined author names.' }).exactOptional(),
  categories: z.array(z.string()).meta({ description: 'Paper categories.' }).exactOptional(),
  createdDate: z.string().meta({ description: 'Original creation date string.' }).exactOptional(),
  updateDate: z.string().meta({ description: 'Last-updated date string.' }).exactOptional(),
})

export type ResearchPaperMetadata = z.infer<typeof ResearchPaperMetadataSchema>

export const ResearchPassageSchema = z.object({
  text: z.string().meta({ description: 'In-body passage text. May include markdown tables.' }),
  score: z.number().meta({ description: 'Dense similarity score for the passage.' }),
})

export type ResearchPassage = z.infer<typeof ResearchPassageSchema>

export const ResearchSearchPapersResponseSchema = z.object({
  success: z.boolean(),
  results: z.array(ResearchPaperResultSchema),
})

export type ResearchSearchPapersResponse = z.infer<typeof ResearchSearchPapersResponseSchema>

export const ResearchPaperMetadataResponseSchema = z.object({
  success: z.boolean(),
  paper: ResearchPaperMetadataSchema,
})

export type ResearchPaperMetadataResponse = z.infer<typeof ResearchPaperMetadataResponseSchema>

export const ResearchReadPaperResponseSchema = z.object({
  success: z.boolean(),
  paper: ResearchPaperMetadataSchema,
  paperId: z.string(),
  query: z.string(),
  passages: z.array(ResearchPassageSchema),
})

export type ResearchReadPaperResponse = z.infer<typeof ResearchReadPaperResponseSchema>

export const ResearchSimilarPapersResponseSchema = z.object({
  success: z.boolean(),
  results: z.array(ResearchPaperResultSchema),
  poolSize: z.int().min(0),
  truncated: z.boolean(),
  note: z.string().nullable().exactOptional(),
})

export type ResearchSimilarPapersResponse = z.infer<typeof ResearchSimilarPapersResponseSchema>

export const DeveloperSearchResultSchema = z.object({
  id: z
    .string()
    .meta({
      description:
        'Stable result id, such as `issue:owner/repo#123`. The prefix is the result kind.',
      examples: ['issue:firecrawl/firecrawl#1234'],
    })
    .exactOptional(),
  url: z.url().exactOptional(),
  title: z
    .string()
    .meta({
      description:
        'Frequently absent on `doc` results, where the source page carries no usable title. Fall back to `url`.',
    })
    .exactOptional(),
  passages: z
    .array(
      z.object({
        text: z.string().exactOptional(),
        citation_url: z
          .url()
          .meta({ description: 'URL to cite for this passage.' })
          .exactOptional(),
        truncated: z
          .boolean()
          .meta({ description: 'Present and true when `text` omits bytes from the full passage.' })
          .exactOptional(),
        served_span: z
          .object({ start: z.int().min(0), end: z.int().min(0) })
          .meta({
            description:
              'Byte offsets of `text` within the full passage when it is one contiguous span. Absent for table context assembled from separate rows.',
          })
          .exactOptional(),
        full_tokens_est: z
          .int()
          .min(0)
          .meta({ description: 'Approximate token count of the full passage.' })
          .exactOptional(),
      }),
    )
    .meta({ description: 'Matched passages in markdown, so tables and code blocks survive.' })
    .exactOptional(),
  license: z
    .string()
    .meta({
      description:
        'SPDX license id, verbatim, including `NOASSERTION`. Absent when the license is not known.',
      examples: ['MIT'],
    })
    .exactOptional(),
})

export type DeveloperSearchResult = z.infer<typeof DeveloperSearchResultSchema>

export const DeveloperSearchResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  results: z.array(DeveloperSearchResultSchema).exactOptional(),
  coverage: z
    .object({
      doc: z.enum(['ok', 'degraded', 'unavailable', 'skipped']).exactOptional(),
      issue: z.enum(['ok', 'degraded', 'unavailable', 'skipped']).exactOptional(),
      pull_request: z.enum(['ok', 'degraded', 'unavailable', 'skipped']).exactOptional(),
      readme: z.enum(['ok', 'degraded', 'unavailable', 'skipped']).exactOptional(),
    })
    .meta({
      description:
        'Outcome for each result type. Check this when an expected result type is missing: `skipped` means your `types` value did not ask for that type, while `degraded` or `unavailable` means the gap came from the index or from a filter, not from the query. A repository filter is one such cause — see [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
    })
    .exactOptional(),
  reranked: z
    .boolean()
    .meta({ description: 'Whether the ranked list went through the reranking stage.' })
    .exactOptional(),
  repos: z
    .array(
      z.object({
        repo: z.string().exactOptional(),
        indexed: z.boolean().exactOptional(),
        types: z
          .object({
            issue: z.boolean().exactOptional(),
            pullRequest: z.boolean().exactOptional(),
            readme: z.boolean().exactOptional(),
          })
          .meta({
            description:
              'Which result types are indexed for this repository: `issue`, `pullRequest`, and `readme`.',
          })
          .exactOptional(),
      }),
    )
    .meta({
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
    })
    .exactOptional(),
  sources: z
    .array(z.object({ source: z.string().exactOptional(), indexed: z.boolean().exactOptional() }))
    .meta({
      description:
        'Present only when `sources` was sent. Reports each id exactly as requested along with whether it is indexed. `indexed: true` means the source has a published generation, so documentation evidence from it may appear; `indexed: false` means nothing from that id can match, which distinguishes an id that is not in the index from a query that simply found nothing.',
      examples: [
        [
          { source: 'some-docs-site', indexed: true },
          { source: 'unknown-docs-site', indexed: false },
        ],
      ],
    })
    .exactOptional(),
})

export type DeveloperSearchResponse = z.infer<typeof DeveloperSearchResponseSchema>

export const GovSearchResponseSchema = z.object({
  success: z.boolean().exactOptional(),
  data: z
    .object({
      web: z
        .array(
          z.object({
            url: z.url().exactOptional(),
            title: z.string().exactOptional(),
            description: z
              .string()
              .meta({ description: 'Matched snippet from the source document.' })
              .exactOptional(),
            position: z
              .int()
              .meta({ description: '1-based rank in the result list.' })
              .exactOptional(),
          }),
        )
        .exactOptional(),
    })
    .exactOptional(),
})

export type GovSearchResponse = z.infer<typeof GovSearchResponseSchema>

export const EndpointFeedbackRequestSchema = z.intersection(
  SearchFeedbackRequestSchema,
  z
    .object({
      endpoint: z.enum(['search', 'scrape', 'parse', 'map']),
      jobId: z.uuid(),
      issues: z
        .array(
          z
            .string()
            .regex(/^[a-z0-9][a-z0-9_-]*$/)
            .max(80),
        )
        .max(20)
        .exactOptional(),
      tags: z
        .array(
          z
            .string()
            .regex(/^[a-z0-9][a-z0-9_-]*$/)
            .max(80),
        )
        .max(20)
        .exactOptional(),
      note: z.string().max(4000).exactOptional(),
      url: z.url().exactOptional(),
      pageNumbers: z.array(z.int().min(1)).max(100).exactOptional(),
      metadata: z
        .any()
        .meta({
          description:
            'Small endpoint-specific metadata object. Must be 8KB or smaller; do not include full endpoint results.',
        })
        .exactOptional(),
      missingContent: z
        .array(
          z.object({
            topic: z.string().min(1).max(200),
            description: z.string().max(2000).exactOptional(),
          }),
        )
        .max(50)
        .exactOptional(),
    })
    .meta({
      description:
        'Submit feedback for a v2 job. Include at least one substantive signal such as issues, note, valuableSources, missingContent, querySuggestions, url, or pageNumbers.',
    }),
)

export type EndpointFeedbackRequest = z.infer<typeof EndpointFeedbackRequestSchema>

export const FeedbackResponseSchema = z.object({
  success: z.boolean().meta({ examples: [true] }),
  feedbackId: z.uuid(),
  creditsRefunded: z.number(),
  alreadySubmitted: z.boolean().exactOptional(),
  dailyCapReached: z.boolean().exactOptional(),
  creditsRefundedToday: z.number().exactOptional(),
  dailyRefundCap: z.number().exactOptional(),
  warning: z.string().exactOptional(),
})

export type FeedbackResponse = z.infer<typeof FeedbackResponseSchema>

export const FeedbackErrorResponseSchema = z.object({
  success: z.boolean().meta({ examples: [false] }),
  error: z.string(),
  feedbackErrorCode: z.string().exactOptional(),
  details: z.array(z.object({})).exactOptional(),
})

export type FeedbackErrorResponse = z.infer<typeof FeedbackErrorResponseSchema>

export const AgentPendingApprovalSchema = z
  .object({
    id: z.string().meta({ description: 'Send this as `approvalId`.' }).exactOptional(),
    kind: z
      .enum(['calls', 'terms'])
      .meta({
        description:
          '`calls`: paid provider calls held back by `requireApproval`. `terms`: providers whose data terms need accepting (`onTermsRequired: "ask"`). Absent on items written before terms offers existed, which are `calls`.',
      })
      .exactOptional(),
    reason: z
      .string()
      .meta({ description: 'Why the agent wants to make these calls.' })
      .exactOptional(),
    calls: z
      .array(
        z.object({
          id: z
            .string()
            .meta({ description: 'Pass in `exchange.approve.callIds` to approve only some calls.' })
            .exactOptional(),
          provider: z.string().exactOptional(),
          capability: z.string().exactOptional(),
          input: z
            .object({})
            .meta({ description: 'The options the call would run with.' })
            .exactOptional(),
          more: z
            .array(z.object({}))
            .meta({ description: 'Further inputs the same call would run with.' })
            .exactOptional(),
          creditsEstimate: z
            .number()
            .nullable()
            .meta({ description: 'Estimated credits, or null when unknown.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'The paid calls waiting for approval. Empty on a `terms` approval.' })
      .exactOptional(),
    terms: z
      .array(
        z.object({
          provider: z.string().exactOptional(),
          name: z.string().exactOptional(),
          capability: z.string().exactOptional(),
          adds: z.string().meta({ description: 'What the provider would add.' }).exactOptional(),
          version: z.string().meta({ description: 'The terms version.' }).exactOptional(),
          digest: z
            .string()
            .nullable()
            .meta({
              description: 'Null when the catalog published no digest; `terms/show` returns it.',
            })
            .exactOptional(),
          url: z
            .string()
            .meta({ description: 'Where a person accepts the terms in the dashboard.' })
            .exactOptional(),
        }),
      )
      .meta({ description: 'On a `terms` approval, the providers whose terms need accepting.' })
      .exactOptional(),
    resolution: z
      .object({
        approved: z.boolean().exactOptional(),
        callIds: z.array(z.string()).exactOptional(),
        always: z.boolean().exactOptional(),
        byRunId: z.string().exactOptional(),
      })
      .nullable()
      .meta({ description: 'Null until a later turn answers the approval.' })
      .exactOptional(),
  })
  .meta({
    description:
      'What the turn stopped to ask. Answer it on the next turn of the thread with `exchange.approve` or `exchange.decline`.',
  })

export type AgentPendingApproval = z.infer<typeof AgentPendingApprovalSchema>

export const AgentExchangeSummarySchema = z
  .object({
    enabled: z.boolean().exactOptional(),
    toolkits: z
      .array(z.string())
      .meta({
        description: 'Pinned providers. Empty or absent means every provider the team can use.',
      })
      .exactOptional(),
    requireApproval: z.boolean().exactOptional(),
    onTermsRequired: z.enum(['skip', 'ask']).exactOptional(),
    paidCalls: z.int().meta({ description: 'Paid provider calls the run made.' }).exactOptional(),
    creditsUsed: z
      .number()
      .nullable()
      .meta({ description: 'Credits the provider calls used, or null when unknown.' })
      .exactOptional(),
    skippedProviders: z
      .array(
        z.object({
          provider: z.string().exactOptional(),
          name: z.string().exactOptional(),
          capability: z.string().exactOptional(),
          adds: z
            .string()
            .meta({ description: 'What the provider would have added.' })
            .exactOptional(),
          reason: z.literal('terms_required').exactOptional(),
          version: z.string().meta({ description: 'The terms version.' }).exactOptional(),
          termsUrl: z
            .string()
            .meta({ description: 'Where a person accepts the terms in the dashboard.' })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'Providers that would have helped but need data terms your team has not accepted. Any `onTermsRequired` mode.',
      })
      .exactOptional(),
    requiresAction: z
      .object({
        type: z.literal('accept_terms').exactOptional(),
        approvalId: z
          .string()
          .meta({
            description: 'The `terms` `pendingApproval` to answer once the terms are accepted.',
          })
          .exactOptional(),
        providers: z
          .array(
            z.object({
              provider: z.string().exactOptional(),
              name: z.string().exactOptional(),
              capability: z.string().exactOptional(),
              adds: z.string().exactOptional(),
              version: z.string().exactOptional(),
              digest: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Null when the catalog published no digest; `terms/show` returns it.',
                })
                .exactOptional(),
              url: z.string().exactOptional(),
              show: z
                .object({})
                .meta({
                  description:
                    'The `terms/show` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
                })
                .exactOptional(),
              accept: z
                .object({})
                .meta({
                  description:
                    'The `terms/accept` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .meta({
        description:
          '`onTermsRequired: "ask"` only, when a terms offer ended the turn: the calls to view and accept each provider\'s terms. Nothing here runs for you, and `terms/accept` must only be called after your user explicitly agrees.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'What the run did with Alexandria. `toolkits` and `requireApproval` are what the run resolved to after thread inheritance.',
  })

export type AgentExchangeSummary = z.infer<typeof AgentExchangeSummarySchema>

export const MonitorIdParamsSchema = z.uuid()

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }

export const getMonitorHandler = defineHandler({
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
  }),
  response: MonitorListResponseSchema,
})

export const postMonitorHandler = defineHandler({
  json: MonitorCreateRequestSchema,
  response: MonitorResponseSchema,
})

export const getMonitorMonitorIdHandler = defineHandler({
  param: z.object({ monitorId: z.uuid() }),
  response: MonitorResponseSchema,
})

export const deleteMonitorMonitorIdHandler = defineHandler({
  param: z.object({ monitorId: z.uuid() }),
  response: SuccessResponseSchema,
})

export const patchMonitorMonitorIdHandler = defineHandler({
  param: z.object({ monitorId: z.uuid() }),
  json: MonitorUpdateRequestSchema,
  response: MonitorResponseSchema,
})

export const postMonitorMonitorIdRunHandler = defineHandler({
  param: z.object({ monitorId: z.uuid() }),
  response: MonitorRunResponseSchema,
})

export const getMonitorMonitorIdChecksHandler = defineHandler({
  param: z.object({ monitorId: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    status: z
      .enum([
        'queued',
        'running',
        'completed',
        'failed',
        'partial',
        'skipped_overlap',
        'skipped_no_credits',
      ])
      .exactOptional(),
  }),
  response: MonitorCheckListResponseSchema,
})

export const getMonitorMonitorIdChecksCheckIdHandler = defineHandler({
  param: z.object({ monitorId: z.uuid(), checkId: z.uuid() }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(25)
      .exactOptional(),
    skip: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .default(0)
      .exactOptional(),
    status: z.enum(['same', 'new', 'changed', 'removed', 'error']).exactOptional(),
  }),
  response: MonitorCheckDetailResponseSchema,
})

export const postScrapeHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      z.intersection(
        z.object({ url: z.url().meta({ description: 'The URL to scrape' }) }),
        ScrapeOptionsSchema,
      ),
      z.object({
        zeroDataRetention: z
          .boolean()
          .default(false)
          .meta({
            description:
              'If true, this will enable zero data retention for this scrape. To enable this feature, please contact help@firecrawl.dev',
          })
          .exactOptional(),
      }),
    ),
    z.object({
      alexandria: z
        .xor([AlexandriaCallSchema, z.array(AlexandriaCallSchema).min(1).max(10)])
        .meta({
          description:
            'Execute one or more catalogued provider tools instead of scraping a URL. Cannot be combined with `url`, `formats`, or other scrape options (400); the only allowed sibling keys are `timeout`, `origin`, and `integration`. Use the `x-request-id` request header as a client-chosen idempotency key (1 to 128 characters of letters, digits, `.`, `_`, `:`, `-`) — it is echoed back, and a completed request with the same key replays its original response and `scrape_id` instead of re-executing. To browse the catalogue and read tool contracts for free, call Find Tools: set `provider` to `firecrawl`, `capability` to `find-tools`, and `options` to a `FindToolsOptions` object. The result `data` is a `FindToolsData` page.',
        })
        .exactOptional(),
      domainTools: z
        .boolean()
        .default(false)
        .meta({
          description:
            "When true on an ordinary URL scrape, `data.tools` lists tool contracts matched to the scraped page's domain (same `DiscoveredTool` shape as search). Requires the team's Alexandria access to be enabled and no zero data retention (403 otherwise). Free.",
        })
        .exactOptional(),
      toolDetail: z
        .enum(['compact', 'summary', 'full'])
        .meta({
          description:
            'How much of each tool contract to return in `data.tools` when `domainTools` is true. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`. If you omit it, tools are returned as with `summary`.',
        })
        .exactOptional(),
    }),
  ),
  response: z.xor([ScrapeResponseSchema, AlexandriaScrapeResponseSchema]),
})

export const postScrapeJobIdInteractHandler = defineHandler({
  param: z.object({ jobId: z.uuid() }),
  json: z.object({
    code: z
      .string()
      .min(1)
      .max(100000)
      .meta({ description: 'Code to execute in the scrape-bound browser sandbox' }),
    language: z
      .enum(['python', 'node', 'bash'])
      .default('node')
      .meta({
        description:
          'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
      })
      .exactOptional(),
    timeout: z
      .int()
      .min(1)
      .max(300)
      .default(30)
      .meta({ description: 'Execution timeout in seconds' })
      .exactOptional(),
    origin: z
      .string()
      .meta({ description: 'Optional origin label used for execution telemetry' })
      .exactOptional(),
  }),
  response: z.object({
    success: z.boolean().exactOptional(),
    cdpUrl: z
      .string()
      .nullable()
      .meta({
        description:
          'Raw Chrome DevTools Protocol (CDP) WebSocket URL for the browser session. Use it to connect directly with Playwright, Puppeteer, or any CDP client.',
      })
      .exactOptional(),
    liveViewUrl: z
      .string()
      .nullable()
      .meta({ description: 'Read-only live view URL for the browser session' })
      .exactOptional(),
    interactiveLiveViewUrl: z
      .string()
      .nullable()
      .meta({ description: 'Interactive live view URL (viewers can control the browser)' })
      .exactOptional(),
    output: z
      .string()
      .nullable()
      .meta({ description: "AI agent's final response (only present when using prompt)" })
      .exactOptional(),
    stdout: z
      .string()
      .nullable()
      .meta({ description: 'Standard output from the code execution' })
      .exactOptional(),
    result: z
      .string()
      .nullable()
      .meta({ description: 'Standard output (alias for stdout)' })
      .exactOptional(),
    stderr: z
      .string()
      .nullable()
      .meta({ description: 'Standard error output from the code execution' })
      .exactOptional(),
    exitCode: z
      .int()
      .nullable()
      .meta({ description: 'Exit code of the executed process' })
      .exactOptional(),
    killed: z
      .boolean()
      .meta({ description: 'Whether the process was killed due to timeout' })
      .exactOptional(),
    error: z
      .string()
      .nullable()
      .meta({ description: 'Error message if the code raised an exception' })
      .exactOptional(),
  }),
})

export const deleteScrapeJobIdInteractHandler = defineHandler({
  param: z.object({ jobId: z.uuid() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getScrapeJobIdHandler = defineHandler({
  param: z.object({ jobId: z.uuid() }),
  response: ScrapeResponseSchema,
})

export const postParseHandler = defineHandler({
  form: z.object({
    file: z
      .file()
      .meta({
        description:
          'The file bytes to parse. Supported extensions: .html, .htm, .xhtml, .pdf, .docx, .doc, .docm, .odt, .ods, .odp, .rtf, .xlsx, .xls, .xlsm, .xlsb, .pptx, .ppt, .pptm, .epub, .csv.',
      }),
    options: z
      .object({
        formats: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.object({ type: z.literal('markdown') }),
                z.object({ type: z.literal('summary') }),
                z.object({ type: z.literal('html') }),
                z.object({ type: z.literal('rawHtml') }),
                z.object({ type: z.literal('links') }),
                z.object({ type: z.literal('images') }),
                z.object({
                  type: z.literal('json'),
                  schema: z
                    .object({})
                    .meta({
                      description:
                        'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
                    })
                    .exactOptional(),
                  prompt: z
                    .string()
                    .meta({ description: 'The prompt to use for the JSON output' })
                    .exactOptional(),
                }),
              ]),
            ),
          )
          .meta({
            description:
              'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
          })
          .exactOptional(),
        onlyMainContent: z
          .stringbool()
          .default(true)
          .meta({
            description:
              'Only return the main content of the page excluding headers, navs, footers, etc.',
          })
          .exactOptional(),
        includeTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Tags to include in the output.' })
          .exactOptional(),
        excludeTags: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .meta({ description: 'Tags to exclude from the output.' })
          .exactOptional(),
        headers: z
          .object({})
          .meta({ description: 'Headers to send when additional network requests are required.' })
          .exactOptional(),
        timeout: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().max(300000),
          )
          .default(30000)
          .meta({
            description:
              'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
          })
          .exactOptional(),
        parsers: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.union([
                z.strictObject({
                  type: z.literal('pdf'),
                  mode: z
                    .enum(['fast', 'auto', 'ocr'])
                    .default('auto')
                    .meta({
                      description:
                        'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
                    })
                    .exactOptional(),
                  maxPages: z
                    .preprocess(
                      (val) =>
                        typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                          ? Number(val)
                          : val,
                      z.number().int().min(1).max(10000),
                    )
                    .meta({ description: 'Maximum number of pages to parse from the PDF.' })
                    .exactOptional(),
                  pages: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
                    })
                    .exactOptional(),
                  blocks: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
                    })
                    .exactOptional(),
                  pageMarkers: z
                    .stringbool()
                    .default(false)
                    .meta({
                      description:
                        'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
                    })
                    .exactOptional(),
                }),
              ]),
            ),
          )
          .meta({
            description:
              'Controls file parser behavior when relevant (for example PDF parser mode).',
          })
          .exactOptional(),
        skipTlsVerification: z
          .stringbool()
          .default(true)
          .meta({ description: 'Skip TLS certificate verification when making requests.' })
          .exactOptional(),
        removeBase64Images: z
          .stringbool()
          .default(true)
          .meta({
            description: 'Remove base64-encoded images from output and keep alt text placeholders.',
          })
          .exactOptional(),
        blockAds: z
          .stringbool()
          .default(true)
          .meta({ description: 'Enable ad and cookie popup blocking.' })
          .exactOptional(),
        checkPromptInjection: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
          })
          .exactOptional(),
        redactPII: z
          .union([
            z.stringbool(),
            z
              .strictObject({
                mode: z
                  .enum(['accurate', 'aggressive', 'fast'])
                  .default('accurate')
                  .meta({
                    description:
                      'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
                  })
                  .exactOptional(),
                entities: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(RedactPIIEntitySchema),
                  )
                  .meta({
                    description:
                      'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
                  })
                  .exactOptional(),
                replaceStyle: z
                  .enum(['tag', 'mask', 'remove'])
                  .default('tag')
                  .meta({
                    description:
                      '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
                  })
                  .exactOptional(),
              })
              .meta({ description: 'Tuning options for PII redaction.' }),
          ])
          .default(false)
          .meta({
            description:
              'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
          })
          .exactOptional(),
        proxy: z
          .enum(['basic', 'auto'])
          .meta({
            description: 'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
          })
          .exactOptional(),
        origin: z
          .string()
          .default('api')
          .meta({ description: 'Origin identifier for analytics and logging.' })
          .exactOptional(),
        integration: z
          .string()
          .nullable()
          .meta({ description: 'Optional integration identifier.' })
          .exactOptional(),
        auditMetadata: AuditMetadataSchema.exactOptional(),
        zeroDataRetention: z
          .stringbool()
          .default(false)
          .meta({
            description:
              'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
          })
          .exactOptional(),
      })
      .meta({
        description: 'Optional parse options sent as JSON in the multipart `options` field.',
      })
      .exactOptional(),
  }),
  response: ScrapeResponseSchema,
})

export const getParseFormatsHandler = defineHandler({
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z
      .object({
        formats: z
          .array(
            z.object({
              format: z
                .string()
                .meta({
                  description: 'Short name of the format, the canonical extension without the dot.',
                  examples: ['docx'],
                })
                .exactOptional(),
              kind: z
                .enum(['document', 'image'])
                .meta({
                  description: "Whether the format is parsed as a document or OCR'd as an image.",
                  examples: ['document'],
                })
                .exactOptional(),
              extensions: z
                .array(z.string())
                .meta({
                  description: 'File extensions accepted for this format, canonical first.',
                  examples: [['.docx']],
                })
                .exactOptional(),
              mimeTypes: z
                .array(z.string())
                .meta({
                  description: 'MIME types accepted for this format.',
                  examples: [
                    ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
                  ],
                })
                .exactOptional(),
              available: z
                .boolean()
                .meta({
                  description:
                    'Whether `/parse` accepts this format for your requests right now. Always `true` for documents; image formats are `false` where image OCR is not enabled.',
                  examples: [true],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postBatchScrapeHandler = defineHandler({
  json: z.intersection(
    z.intersection(
      z.object({
        urls: z.array(z.url().meta({ description: 'The URL to scrape' })),
        webhook: z
          .object({
            url: z
              .string()
              .meta({
                description:
                  'The URL to send the webhook to. This will trigger for batch scrape started (batch_scrape.started), every page scraped (batch_scrape.page) and when the batch scrape is completed (batch_scrape.completed or batch_scrape.failed). The response will be the same as the `/scrape` endpoint.',
              }),
            headers: z
              .record(z.string(), z.string())
              .meta({ description: 'Headers to send to the webhook URL.' })
              .exactOptional(),
            metadata: z
              .any()
              .meta({
                description:
                  'Custom metadata that will be included in all webhook payloads for this crawl',
              })
              .exactOptional(),
            events: z
              .array(z.enum(['completed', 'page', 'failed', 'started']))
              .meta({
                description:
                  'Type of events that should be sent to the webhook URL. (default: all)',
              })
              .exactOptional(),
          })
          .meta({ description: 'A webhook specification object.' })
          .exactOptional(),
        maxConcurrency: z
          .int()
          .meta({
            description:
              "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this batch scrape. If not specified, the batch scrape adheres to your team's concurrency limit.",
          })
          .exactOptional(),
        ignoreInvalidURLs: z
          .boolean()
          .default(true)
          .meta({
            description:
              'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, a batch scrape using the remaining valid URLs will be created, and the invalid URLs will be returned in the invalidURLs field of the response.',
          })
          .exactOptional(),
      }),
      ScrapeOptionsSchema,
    ),
    z.object({
      zeroDataRetention: z
        .boolean()
        .default(false)
        .meta({
          description:
            'If true, this will enable zero data retention for this batch scrape. To enable this feature, please contact help@firecrawl.dev',
        })
        .exactOptional(),
    }),
  ),
  response: BatchScrapeResponseObjSchema,
})

export const getBatchScrapeIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: BatchScrapeStatusResponseObjSchema,
})

export const deleteBatchScrapeIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    status: z
      .literal('cancelled')
      .meta({ examples: ['cancelled'] })
      .exactOptional(),
  }),
})

export const getBatchScrapeIdErrorsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: CrawlErrorsResponseObjSchema,
})

export const getCrawlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: CrawlStatusResponseObjSchema,
})

export const deleteCrawlIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: z.object({
    status: z
      .literal('cancelled')
      .meta({ examples: ['cancelled'] })
      .exactOptional(),
  }),
})

export const getCrawlIdErrorsHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: CrawlErrorsResponseObjSchema,
})

export const postCrawlHandler = defineHandler({
  json: z.object({
    url: z.url().meta({ description: 'The base URL to start crawling from' }),
    prompt: z
      .string()
      .meta({
        description:
          'A prompt to use to generate the crawler options (all the parameters below) from natural language. Explicitly set parameters will override the generated equivalents.',
      })
      .exactOptional(),
    excludePaths: z
      .array(z.string().max(2000))
      .max(1000)
      .meta({
        description:
          'URL pathname regex patterns that exclude matching URLs from the crawl. For example, if you set "excludePaths": ["blog/.*"] for the base URL firecrawl.dev, any results matching that pattern will be excluded, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
      })
      .exactOptional(),
    includePaths: z
      .array(z.string().max(2000))
      .max(1000)
      .meta({
        description:
          'URL pathname regex patterns that include matching URLs in the crawl. Only the paths that match the specified patterns will be included in the response. Note: the starting URL is also checked against these patterns — if it does not match, the crawl may return 0 pages. For example, if you set "includePaths": ["blog/.*"] for the base URL firecrawl.dev/blog, only pages under /blog/ will be included in the results, such as https://www.firecrawl.dev/blog/firecrawl-launch-week-1-recap. Patterns use Rust regex (RE2-style) syntax: look-around and backreferences are not supported, and a pattern that does not compile is rejected with a 400. Each field accepts at most 1000 patterns of at most 2000 characters each, and includePaths and excludePaths together may contain at most 1000 patterns and 100,000 characters in total. For keyword-style filtering, send one short pattern per term rather than combining terms into a single long alternation.',
      })
      .exactOptional(),
    maxDiscoveryDepth: z
      .int()
      .meta({
        description:
          "Maximum depth to crawl based on discovery order. The root site and sitemapped pages has a discovery depth of 0. For example, if you set it to 1, and you set `sitemap: 'skip'`, you will only crawl the entered URL and all URLs that are linked on that page.",
      })
      .exactOptional(),
    sitemap: z
      .enum(['skip', 'include', 'only'])
      .default('include')
      .meta({
        description:
          "Sitemap mode when crawling. If you set it to 'skip', the crawler will ignore the website sitemap and only crawl the entered URL and discover pages from there onwards. If you set it to 'only', the crawler will only crawl URLs from the sitemap (plus the start URL) and will not discover links from HTML.",
      })
      .exactOptional(),
    ignoreQueryParameters: z
      .boolean()
      .default(false)
      .meta({
        description: 'Do not re-scrape the same path with different (or none) query parameters',
      })
      .exactOptional(),
    regexOnFullURL: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, includePaths and excludePaths regex patterns are matched against the full URL (including query parameters) instead of just the URL pathname. Useful when you need to filter URLs based on query strings.',
      })
      .exactOptional(),
    limit: z
      .int()
      .default(10000)
      .meta({ description: 'Maximum number of pages to crawl. Default limit is 10000.' })
      .exactOptional(),
    crawlEntireDomain: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Allows the crawler to follow internal links to sibling or parent URLs, not just child paths.\n\nfalse: Only crawls deeper (child) URLs.\n→ e.g. /features/feature-1 → /features/feature-1/tips ✅\n→ Won't follow /pricing or / ❌\n\ntrue: Crawls any internal links, including siblings and parents.\n→ e.g. /features/feature-1 → /pricing, /, etc. ✅\n\nUse true for broader internal coverage beyond nested paths.",
      })
      .exactOptional(),
    allowExternalLinks: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Allows the crawler to follow links to external websites. External links are followed one hop (the links found on those external pages are not crawled). Links pointing to an external site's homepage (a root URL with no path) are skipped and reported in Get Crawl Errors with the code EXTERNAL_LINK; redirects to an external homepage are skipped for the same reason.",
      })
      .exactOptional(),
    allowSubdomains: z
      .boolean()
      .default(false)
      .meta({ description: 'Allows the crawler to follow links to subdomains of the main domain.' })
      .exactOptional(),
    ignoreRobotsTxt: z
      .boolean()
      .default(false)
      .meta({
        description:
          "Ignore the website's robots.txt rules. Enterprise only — contact support@firecrawl.com to enable.",
      })
      .exactOptional(),
    robotsUserAgent: z
      .string()
      .meta({
        description:
          'Custom User-Agent string for robots.txt evaluation. When set, robots.txt is fetched with this User-Agent and allow/disallow rules are matched against it instead of the default. Enterprise only — contact support@firecrawl.com to enable.',
      })
      .exactOptional(),
    delay: z
      .number()
      .meta({
        description:
          'Delay in seconds between scrapes. This helps respect website rate limits. Setting this forces concurrency to 1.',
      })
      .exactOptional(),
    maxConcurrency: z
      .int()
      .meta({
        description:
          "Maximum number of concurrent scrapes. This parameter allows you to set a concurrency limit for this crawl. If not specified, the crawl adheres to your team's concurrency limit.",
      })
      .exactOptional(),
    webhook: z
      .object({
        url: z
          .string()
          .meta({
            description:
              'The URL to send the webhook to. This will trigger for crawl started (crawl.started), every page crawled (crawl.page) and when the crawl is completed (crawl.completed or crawl.failed). The response will be the same as the `/scrape` endpoint.',
          }),
        headers: z
          .record(z.string(), z.string())
          .meta({ description: 'Headers to send to the webhook URL.' })
          .exactOptional(),
        metadata: z
          .any()
          .meta({
            description:
              'Custom metadata that will be included in all webhook payloads for this crawl',
          })
          .exactOptional(),
        events: z
          .array(z.enum(['completed', 'page', 'failed', 'started']))
          .meta({
            description: 'Type of events that should be sent to the webhook URL. (default: all)',
          })
          .exactOptional(),
      })
      .meta({ description: 'A webhook specification object.' })
      .exactOptional(),
    scrapeOptions: ScrapeOptionsSchema.exactOptional(),
    zeroDataRetention: z
      .boolean()
      .default(false)
      .meta({
        description:
          'If true, this will enable zero data retention for this crawl. To enable this feature, please contact help@firecrawl.dev',
      })
      .exactOptional(),
  }),
  response: CrawlResponseSchema,
})

export const postCrawlParamsPreviewHandler = defineHandler({
  json: z.object({
    url: z.url().meta({ description: 'The URL to crawl' }),
    prompt: z
      .string()
      .max(10000)
      .meta({ description: 'Natural language prompt describing what you want to crawl' }),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z
      .object({
        url: z.url().meta({ description: 'The URL to crawl' }).exactOptional(),
        includePaths: z
          .array(z.string())
          .meta({ description: 'URL patterns to include' })
          .exactOptional(),
        excludePaths: z
          .array(z.string())
          .meta({ description: 'URL patterns to exclude' })
          .exactOptional(),
        maxDepth: z.int().meta({ description: 'Maximum crawl depth' }).exactOptional(),
        maxDiscoveryDepth: z.int().meta({ description: 'Maximum discovery depth' }).exactOptional(),
        crawlEntireDomain: z
          .boolean()
          .meta({ description: 'Whether to crawl the entire domain' })
          .exactOptional(),
        allowExternalLinks: z
          .boolean()
          .meta({ description: 'Whether to allow external links' })
          .exactOptional(),
        allowSubdomains: z
          .boolean()
          .meta({ description: 'Whether to allow subdomains' })
          .exactOptional(),
        sitemap: z
          .enum(['skip', 'include'])
          .meta({ description: 'Sitemap handling strategy' })
          .exactOptional(),
        ignoreQueryParameters: z
          .boolean()
          .meta({ description: 'Whether to ignore query parameters' })
          .exactOptional(),
        ignoreRobotsTxt: z
          .boolean()
          .meta({ description: 'Whether robots.txt rules are ignored' })
          .exactOptional(),
        robotsUserAgent: z
          .string()
          .meta({ description: 'Custom User-Agent string used for robots.txt evaluation' })
          .exactOptional(),
        deduplicateSimilarURLs: z
          .boolean()
          .meta({ description: 'Whether to deduplicate similar URLs' })
          .exactOptional(),
        delay: z
          .number()
          .meta({ description: 'Delay between requests in milliseconds' })
          .exactOptional(),
        limit: z.int().meta({ description: 'Maximum number of pages to crawl' }).exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getCrawlActiveHandler = defineHandler({
  response: z
    .looseObject({
      success: z.boolean().meta({ examples: [true] }),
      crawls: z
        .array(
          z
            .looseObject({
              id: z.uuid().meta({ description: 'The unique identifier of the crawl' }),
              teamId: z.string().meta({ description: 'The ID of the team that owns the crawl' }),
              url: z.url().meta({ description: 'The origin URL of the crawl' }),
              options: z
                .object({ scrapeOptions: ScrapeOptionsSchema.exactOptional() })
                .meta({ description: 'The crawler options used for this crawl' }),
            })
            .refine((val) => ['status'].every((key) => key in val)),
        )
        .exactOptional(),
    })
    .refine((val) => ['data'].every((key) => key in val)),
})

export const postMapHandler = defineHandler({
  json: z.object({
    url: z.url().meta({ description: 'The base URL to start crawling from' }),
    search: z
      .string()
      .meta({
        description:
          "Specify a search query to order the results by relevance. Example: 'blog' will return URLs that contain the word 'blog' in the URL ordered by relevance.",
      })
      .exactOptional(),
    sitemap: z
      .enum(['skip', 'include', 'only'])
      .default('include')
      .meta({
        description:
          "Sitemap mode when mapping. If you set it to `skip`, the sitemap won't be used to find URLs. If you set it to `only`, only URLs that are in the sitemap will be returned. By default (`include`), the sitemap and other methods will be used together to find URLs.",
      })
      .exactOptional(),
    includeSubdomains: z
      .boolean()
      .default(true)
      .meta({ description: 'Include subdomains of the website' })
      .exactOptional(),
    ignoreQueryParameters: z
      .boolean()
      .default(true)
      .meta({ description: 'Do not return URLs with query parameters' })
      .exactOptional(),
    ignoreCache: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Bypass the sitemap cache to retrieve fresh URLs. Sitemap data is cached for up to 7 days; use this parameter when your sitemap has been recently updated.',
      })
      .exactOptional(),
    limit: z
      .int()
      .max(100000)
      .default(5000)
      .meta({ description: 'Maximum number of links to return' })
      .exactOptional(),
    timeout: z
      .int()
      .meta({ description: 'Timeout in milliseconds. There is no timeout by default.' })
      .exactOptional(),
    location: z
      .object({
        country: z
          .string()
          .regex(/^[A-Z]{2}$/)
          .default('US')
          .meta({ description: "ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')" })
          .exactOptional(),
        languages: z
          .array(z.string().meta({ examples: ['en-US'] }))
          .meta({
            description:
              'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
          })
          .exactOptional(),
      })
      .meta({
        description:
          "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
      })
      .exactOptional(),
    auditMetadata: AuditMetadataSchema.exactOptional(),
    threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
  }),
  response: MapResponseSchema,
})

export const postExtractHandler = defineHandler({
  json: z.object({
    urls: z.array(
      z
        .url()
        .meta({ description: 'The URLs to extract data from. URLs should be in glob format.' }),
    ),
    prompt: z
      .string()
      .meta({ description: 'Prompt to guide the extraction process' })
      .exactOptional(),
    schema: z
      .object({})
      .meta({
        description:
          'Schema to define the structure of the extracted data. Must conform to [JSON Schema](https://json-schema.org/).',
      })
      .exactOptional(),
    enableWebSearch: z
      .boolean()
      .default(false)
      .meta({
        description: 'When true, the extraction will use web search to find additional data',
      })
      .exactOptional(),
    ignoreSitemap: z
      .boolean()
      .default(false)
      .meta({ description: 'When true, sitemap.xml files will be ignored during website scanning' })
      .exactOptional(),
    includeSubdomains: z
      .boolean()
      .default(true)
      .meta({ description: 'When true, subdomains of the provided URLs will also be scanned' })
      .exactOptional(),
    showSources: z
      .boolean()
      .default(false)
      .meta({
        description:
          'When true, the sources used to extract the data will be included in the response as `sources` key',
      })
      .exactOptional(),
    scrapeOptions: ScrapeOptionsSchema.exactOptional(),
    ignoreInvalidURLs: z
      .boolean()
      .default(true)
      .meta({
        description:
          'If invalid URLs are specified in the urls array, they will be ignored. Instead of them failing the entire request, an extract using the remaining valid URLs will be performed, and the invalid URLs will be returned in the invalidURLs field of the response.',
      })
      .exactOptional(),
    threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
  }),
  response: ExtractResponseSchema,
})

export const getExtractIdHandler = defineHandler({
  param: z.object({ id: z.uuid() }),
  response: ExtractStatusResponseSchema,
})

export const getAgentHandler = defineHandler({
  query: z.object({
    before: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
  }),
  response: z.object({
    success: z.boolean().exactOptional(),
    agents: z
      .array(
        z.object({
          id: z.uuid().exactOptional(),
          createdAt: z.iso.datetime({ offset: true }).exactOptional(),
          targetHint: z
            .string()
            .meta({ description: "Short hint describing the run's target (first URL or prompt)" })
            .exactOptional(),
          origin: z
            .string()
            .meta({ description: 'Origin of the run (e.g. "api")' })
            .exactOptional(),
          integration: z
            .string()
            .meta({ description: 'Integration identifier, if the run was started with one' })
            .exactOptional(),
          settings: z
            .object({
              hidden: z.boolean().exactOptional(),
              starred: z.boolean().exactOptional(),
              label: z.string().exactOptional(),
            })
            .exactOptional(),
          status: z.enum(['processing', 'completed', 'failed']).exactOptional(),
          options: z
            .object({
              urls: z.array(z.url()).exactOptional(),
              prompt: z.string().exactOptional(),
              schema: z.object({}).exactOptional(),
              model: z
                .enum(['spark-2', 'spark-1-pro', 'spark-1-mini'])
                .meta({
                  description:
                    'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
                })
                .exactOptional(),
              effort: z
                .enum(['low', 'medium', 'high'])
                .meta({
                  description:
                    'Reasoning budget used for the agent run (only present for runs that set effort)',
                })
                .exactOptional(),
            })
            .meta({ description: 'Options the run was started with' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    next: z
      .string()
      .meta({ description: 'Absolute URL of the next page. Only present when more pages exist.' })
      .exactOptional(),
  }),
})

export const postAgentHandler = defineHandler({
  json: z.object({
    urls: z
      .array(z.url())
      .meta({ description: 'Optional list of URLs to constrain the agent to' })
      .exactOptional(),
    prompt: z
      .string()
      .max(10000)
      .meta({ description: 'The prompt describing what data to extract' }),
    schema: z
      .object({})
      .meta({ description: 'Optional JSON schema to structure the extracted data' })
      .exactOptional(),
    maxCredits: z
      .number()
      .meta({
        description:
          'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
      })
      .exactOptional(),
    strictConstrainToURLs: z
      .boolean()
      .meta({ description: 'If true, agent will only visit URLs provided in the urls array' })
      .exactOptional(),
    model: z
      .enum(['spark-2', 'spark-1-mini', 'spark-1-pro'])
      .default('spark-2')
      .meta({
        description:
          'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
      })
      .exactOptional(),
    effort: z
      .enum(['low', 'medium', 'high'])
      .meta({
        description:
          'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
      })
      .exactOptional(),
    webhook: z
      .object({
        url: z.url().meta({ description: 'The URL to send webhook events to.' }),
        headers: z
          .record(z.string(), z.string())
          .meta({ description: 'Headers to send to the webhook URL.' })
          .exactOptional(),
        metadata: z
          .record(z.string(), z.string())
          .meta({
            description:
              'Custom metadata that will be included in all webhook payloads for this agent job.',
          })
          .exactOptional(),
        events: z
          .array(z.enum(['started', 'action', 'completed', 'failed', 'cancelled']))
          .default(['started', 'action', 'completed', 'failed', 'cancelled'])
          .meta({ description: 'The events to send to the webhook URL. Defaults to all events.' })
          .exactOptional(),
      })
      .meta({
        description:
          'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
      })
      .exactOptional(),
    auditMetadata: AuditMetadataSchema.exactOptional(),
    threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
    threadId: z
      .uuid()
      .meta({
        description:
          "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
      })
      .exactOptional(),
    mode: z
      .enum(['extract', 'chat'])
      .default('extract')
      .meta({
        description:
          "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
      })
      .exactOptional(),
    exchange: z
      .strictObject({
        enabled: z
          .boolean()
          .default(true)
          .meta({
            description:
              'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
          })
          .exactOptional(),
        toolkits: z
          .array(z.string())
          .max(5)
          .meta({
            description:
              'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
          })
          .exactOptional(),
        maxCalls: z
          .int()
          .min(1)
          .max(30)
          .default(16)
          .meta({ description: 'Most provider calls the agent may make in this turn.' })
          .exactOptional(),
        requireApproval: z
          .boolean()
          .default(false)
          .meta({
            description:
              'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
          })
          .exactOptional(),
        approve: z
          .strictObject({
            approvalId: z.uuid().meta({ description: 'The `pendingApproval.id` to answer.' }),
            callIds: z
              .array(z.string())
              .meta({
                description:
                  'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
              })
              .exactOptional(),
            always: z
              .boolean()
              .default(false)
              .meta({
                description:
                  'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
          })
          .exactOptional(),
        decline: z
          .strictObject({
            approvalId: z.uuid().meta({ description: 'The `pendingApproval.id` to answer.' }),
          })
          .meta({
            description:
              'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
          })
          .exactOptional(),
        onTermsRequired: z
          .enum(['skip', 'ask'])
          .default('skip')
          .meta({
            description:
              "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
          })
          .exactOptional(),
      })
      .meta({
        description:
          "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
      })
      .exactOptional(),
  }),
  response: z.object({
    success: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    threadId: z
      .uuid()
      .meta({
        description:
          'The thread this run belongs to. Pass it as `threadId` to continue the thread.',
      })
      .exactOptional(),
    threadTurn: z
      .int()
      .meta({ description: "This run's turn in the thread, starting at 1." })
      .exactOptional(),
  }),
})

export const getAgentJobIdHandler = defineHandler({
  param: z.object({ jobId: z.uuid() }),
  response: z.object({
    success: z.boolean().exactOptional(),
    status: z.enum(['processing', 'completed', 'failed']).exactOptional(),
    data: z
      .object({})
      .meta({
        description:
          'The extracted data (only present when status is completed). Never set on a failed run, including one that stopped at its credit limit.',
      })
      .exactOptional(),
    partial: z
      .any()
      .meta({
        description:
          'Best-effort JSON recovered from an incomplete run. Only present on some failed runs, such as one that reached `maxCredits`; never present while the run is processing. It may be missing rows or fields, so do not treat it as a completed result.',
      })
      .exactOptional(),
    partialSchemaValid: z
      .boolean()
      .meta({
        description:
          "Whether `partial` validates against the request's JSON schema. Only present when `partial` is present and the request included a `schema`.",
      })
      .exactOptional(),
    stopReason: z
      .literal('credit_limit_reached')
      .meta({
        description:
          'Why a failed run stopped early. `credit_limit_reached` means the run hit its `maxCredits` limit. Only present when status is failed.',
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A note from the agent about the result. In `chat` mode, a follow-up that asks for no new data is answered here instead of in `data`. On a failed credit-limit stop, it may explain what is incomplete.',
      })
      .exactOptional(),
    model: z
      .enum(['spark-2', 'spark-1-pro', 'spark-1-mini'])
      .default('spark-2')
      .meta({
        description:
          'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
      })
      .exactOptional(),
    effort: z
      .enum(['low', 'medium', 'high'])
      .meta({
        description:
          'Reasoning budget used for the agent run (only present for runs that set effort)',
      })
      .exactOptional(),
    error: z
      .string()
      .meta({ description: 'Error message (only present when status is failed)' })
      .exactOptional(),
    expiresAt: z.iso.datetime({ offset: true }).exactOptional(),
    creditsUsed: z.number().exactOptional(),
    threadId: z.uuid().meta({ description: 'The thread this run belongs to.' }).exactOptional(),
    threadTurn: z
      .int()
      .meta({ description: "This run's turn in the thread, starting at 1." })
      .exactOptional(),
    mode: z.enum(['extract', 'chat']).exactOptional(),
    suggestions: z
      .array(z.object({ label: z.string().exactOptional(), prompt: z.string().exactOptional() }))
      .meta({ description: 'Follow-ups the agent offers for the next turn of the thread.' })
      .exactOptional(),
    pendingApproval: AgentPendingApprovalSchema.exactOptional(),
    exchange: AgentExchangeSummarySchema.exactOptional(),
  }),
})

export const deleteAgentJobIdHandler = defineHandler({
  param: z.object({ jobId: z.uuid() }),
  response: z.object({ success: z.boolean().exactOptional() }),
})

export const getAgentJobIdTraceHandler = defineHandler({
  param: z.object({ jobId: z.uuid() }),
  query: z.object({ liveView: z.enum(['true', 'false']).exactOptional() }),
  response: z.object({
    success: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    events: z
      .array(AgentTraceEventSchema)
      .meta({
        description:
          'Canonical execution events for the run; group by agent.id, then order each group by producerSequence, which is monotonic per emitting agent. artifact.updated events carry the snapshotId values used by the snapshots endpoint.',
      })
      .exactOptional(),
    creditsUsed: z
      .number()
      .meta({ description: 'Credits consumed so far, capped at maxCredits if one was set.' })
      .exactOptional(),
    activeBrowserSessions: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          liveViewUrl: z.string().exactOptional(),
          viewport: z
            .object({ width: z.number().exactOptional(), height: z.number().exactOptional() })
            .exactOptional(),
        }),
      )
      .meta({ description: 'Currently active browser sessions (only present when liveView=true).' })
      .exactOptional(),
  }),
})

export const getAgentJobIdSnapshotsSnapshotIdHandler = defineHandler({
  param: z.object({ jobId: z.uuid(), snapshotId: z.uuid() }),
  response: z.object({
    success: z.boolean().exactOptional(),
    id: z.uuid().exactOptional(),
    snapshotId: z.uuid().exactOptional(),
    snapshot: z
      .string()
      .meta({
        description:
          "The snapshot content as a JSON-encoded string — the agent's working output artifact at that point in the run.",
      })
      .exactOptional(),
  }),
})

export const getTeamCreditUsageHandler = defineHandler({
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z
      .object({
        remainingCredits: z
          .number()
          .meta({ description: 'Number of credits remaining for the team', examples: [1000] })
          .exactOptional(),
        planCredits: z
          .number()
          .meta({
            description:
              'Number of credits in the plan. This does not include coupon credits or credits added by pay-as-you-go.',
            examples: [500000],
          })
          .exactOptional(),
        billingPeriodStart: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Start date of the current billing period.',
            examples: ['2025-01-01T00:00:00Z'],
          })
          .exactOptional(),
        billingPeriodEnd: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'End date of the current billing period.',
            examples: ['2025-01-31T23:59:59Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getTeamCreditUsageHistoricalHandler = defineHandler({
  query: z.object({ byApiKey: z.stringbool().default(false).exactOptional() }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    periods: z
      .array(
        z.object({
          startDate: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Start date of the billing period',
              examples: ['2025-01-01T00:00:00Z'],
            })
            .exactOptional(),
          endDate: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'End date of the billing period',
              examples: ['2025-01-31T23:59:59Z'],
            })
            .exactOptional(),
          apiKey: z
            .string()
            .nullable()
            .meta({
              description:
                'Name of the API key used for the billing period. null if byApiKey is false (default)',
            })
            .exactOptional(),
          totalCredits: z
            .int()
            .meta({
              description: 'Total number of credits used in the billing period',
              examples: [1000],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getTeamTokenUsageHandler = defineHandler({
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z
      .object({
        remainingTokens: z
          .number()
          .meta({ description: 'Number of tokens remaining for the team', examples: [1000] })
          .exactOptional(),
        planTokens: z
          .number()
          .meta({
            description: 'Number of tokens in the plan. This does not include coupon tokens.',
            examples: [500000],
          })
          .exactOptional(),
        billingPeriodStart: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'Start date of the current billing period.',
            examples: ['2025-01-01T00:00:00Z'],
          })
          .exactOptional(),
        billingPeriodEnd: z.iso
          .datetime({ offset: true })
          .nullable()
          .meta({
            description: 'End date of the current billing period.',
            examples: ['2025-01-31T23:59:59Z'],
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
})

export const getTeamTokenUsageHistoricalHandler = defineHandler({
  query: z.object({ byApiKey: z.stringbool().default(false).exactOptional() }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    periods: z
      .array(
        z.object({
          startDate: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'Start date of the billing period',
              examples: ['2025-01-01T00:00:00Z'],
            })
            .exactOptional(),
          endDate: z.iso
            .datetime({ offset: true })
            .meta({
              description: 'End date of the billing period',
              examples: ['2025-01-31T23:59:59Z'],
            })
            .exactOptional(),
          apiKey: z
            .string()
            .nullable()
            .meta({
              description:
                'Name of the API key used for the billing period. null if byApiKey is false (default)',
            })
            .exactOptional(),
          totalTokens: z
            .int()
            .meta({
              description: 'Total number of tokens used in the billing period',
              examples: [1000],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const getTeamQueueStatusHandler = defineHandler({
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    jobsInQueue: z
      .number()
      .meta({ description: 'Number of jobs currently in your queue' })
      .exactOptional(),
    activeJobsInQueue: z
      .number()
      .meta({ description: 'Number of jobs currently active' })
      .exactOptional(),
    waitingJobsInQueue: z
      .number()
      .meta({ description: 'Number of jobs currently waiting' })
      .exactOptional(),
    maxConcurrency: z
      .number()
      .meta({ description: 'Maximum number of concurrent active jobs based on your plan' })
      .exactOptional(),
    mostRecentSuccess: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'Timestamp of the most recent successful job' })
      .exactOptional(),
  }),
})

export const getTeamActivityHandler = defineHandler({
  query: z.object({
    endpoint: z
      .enum([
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
      ])
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(50)
      .exactOptional(),
    cursor: z.string().exactOptional(),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z
      .array(
        z.object({
          id: z
            .string()
            .meta({
              description:
                'The job ID. Use this with the corresponding GET endpoint to retrieve results.',
            })
            .exactOptional(),
          endpoint: z
            .enum([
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
            ])
            .meta({ description: 'The endpoint used for this job' })
            .exactOptional(),
          api_version: z
            .string()
            .meta({ description: 'The API version used for this request', examples: ['v1'] })
            .exactOptional(),
          created_at: z.iso
            .datetime({ offset: true })
            .meta({ description: 'When the job was created' })
            .exactOptional(),
          target: z
            .string()
            .nullable()
            .meta({ description: 'The URL or query that was submitted' })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    cursor: z
      .string()
      .nullable()
      .meta({ description: 'Cursor to use for the next page. Null if there are no more results.' })
      .exactOptional(),
    has_more: z
      .boolean()
      .meta({ description: 'Whether there are more results available' })
      .exactOptional(),
  }),
})

export const getTeamThreatProtectionHandler = defineHandler({
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z
      .object({
        mode: z
          .enum(['off', 'normal'])
          .meta({
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            examples: ['normal'],
          })
          .exactOptional(),
        riskScoreThreshold: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            examples: [75],
          })
          .exactOptional(),
        blacklist: z
          .array(z.string())
          .meta({
            description:
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            examples: [['*.risky.example']],
          })
          .exactOptional(),
        whitelist: z
          .array(z.string())
          .meta({
            description: 'Exact domains or globs always allowed. Wins over every other rule.',
            examples: [['*.trusted.example']],
          })
          .exactOptional(),
        blockedTlds: z
          .array(z.string())
          .meta({
            description: 'Top-level domains to block outright, lowercase without a leading dot.',
            examples: [['zip']],
          })
          .exactOptional(),
        failurePolicy: z
          .enum(['open', 'closed'])
          .meta({
            description:
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            examples: ['closed'],
          })
          .exactOptional(),
        allowRequestOverrides: z
          .boolean()
          .meta({
            description:
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            examples: [true],
          })
          .exactOptional(),
        configured: z
          .boolean()
          .meta({
            description: 'Whether the organization has saved a policy (vs. serving defaults).',
            examples: [true],
          })
          .exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const putTeamThreatProtectionHandler = defineHandler({
  json: z.object({
    mode: z
      .enum(['off', 'normal'])
      .meta({
        description:
          'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
        examples: ['normal'],
      }),
    riskScoreThreshold: z
      .int()
      .min(0)
      .max(100)
      .meta({
        description:
          'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
        examples: [75],
      })
      .exactOptional(),
    blacklist: z
      .array(z.string())
      .meta({
        description:
          'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
        examples: [['*.risky.example']],
      })
      .exactOptional(),
    whitelist: z
      .array(z.string())
      .meta({
        description: 'Exact domains or globs always allowed. Wins over every other rule.',
        examples: [['*.trusted.example']],
      })
      .exactOptional(),
    blockedTlds: z
      .array(z.string())
      .meta({
        description: 'Top-level domains to block outright, lowercase without a leading dot.',
        examples: [['zip']],
      })
      .exactOptional(),
    failurePolicy: z
      .enum(['open', 'closed'])
      .meta({
        description:
          'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
        examples: ['closed'],
      })
      .exactOptional(),
    allowRequestOverrides: z
      .boolean()
      .meta({
        description:
          'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
        examples: [true],
      })
      .exactOptional(),
  }),
  response: z.object({
    success: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    data: z
      .object({
        mode: z
          .enum(['off', 'normal'])
          .meta({
            description:
              'Threat protection mode. `off` disables checks; `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
            examples: ['normal'],
          })
          .exactOptional(),
        riskScoreThreshold: z
          .int()
          .min(0)
          .max(100)
          .meta({
            description:
              'Normalized score (0-100) at or above which a classifier verdict is blocked. Lower is stricter.',
            examples: [75],
          })
          .exactOptional(),
        blacklist: z
          .array(z.string())
          .meta({
            description:
              'Exact domains or globs (e.g. `*.example.com`) always blocked, without a classifier call.',
            examples: [['*.risky.example']],
          })
          .exactOptional(),
        whitelist: z
          .array(z.string())
          .meta({
            description: 'Exact domains or globs always allowed. Wins over every other rule.',
            examples: [['*.trusted.example']],
          })
          .exactOptional(),
        blockedTlds: z
          .array(z.string())
          .meta({
            description: 'Top-level domains to block outright, lowercase without a leading dot.',
            examples: [['zip']],
          })
          .exactOptional(),
        failurePolicy: z
          .enum(['open', 'closed'])
          .meta({
            description:
              'Behavior when the classifier is unreachable: `closed` blocks (default), `open` allows.',
            examples: ['closed'],
          })
          .exactOptional(),
        allowRequestOverrides: z
          .boolean()
          .meta({
            description:
              'Whether individual requests may pass a `threatProtection` object. When false, such requests are rejected with 403.',
            examples: [true],
          })
          .exactOptional(),
        configured: z
          .boolean()
          .meta({
            description: 'Whether the organization has saved a policy (vs. serving defaults).',
            examples: [true],
          })
          .exactOptional(),
        updatedAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
      })
      .exactOptional(),
  }),
})

export const postSearchHandler = defineHandler({
  json: z.object({
    query: z.string().max(500).meta({ description: 'The search query' }),
    limit: z
      .int()
      .min(1)
      .max(100)
      .default(10)
      .meta({
        description:
          'Maximum number of results to return (per source type when using multiple sources)',
      })
      .exactOptional(),
    sources: z
      .array(
        z.xor([
          z.object({
            type: z.literal('web'),
            tbs: z
              .string()
              .meta({
                description:
                  'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
              })
              .exactOptional(),
            location: z
              .string()
              .meta({ description: 'Location parameter for search results' })
              .exactOptional(),
          }),
          z.object({ type: z.literal('images') }),
          z.object({ type: z.literal('news') }),
          z.strictObject({ type: z.literal('alexandria') }),
        ]),
      )
      .meta({
        description:
          'Sources to search. Will determine the arrays available in the response. Defaults to [\'web\']. The plain string form (e.g. `["web", "alexandria"]`) is also accepted. The `alexandria` source returns tool contracts discovered from the Alexandria catalogue in `data.tools` instead of search results; it is free and is never counted in `creditsUsed`. Requires the team\'s Alexandria access to be enabled (403 otherwise).',
      })
      .exactOptional(),
    domainTools: z
      .boolean()
      .meta({
        description:
          'Include tool contracts whose provider matches the domains of the returned web results. Defaults to on when `alexandria` is among the sources; set `false` to disable, or `true` alone to add domain-matched tools beside ordinary web results. Free.',
      })
      .exactOptional(),
    toolDetail: z
      .enum(['compact', 'summary', 'full'])
      .default('compact')
      .meta({
        description:
          'How much of each tool contract to return in `data.tools`. `compact` returns only `provider`, `capability`, and `description`. `summary` returns the full tool entry without `options` and `response`. `full` also returns `options`, `response`, and `examples`.',
      })
      .exactOptional(),
    categories: z
      .array(
        z.xor([
          z.object({ type: z.literal('developer') }),
          z.object({ type: z.literal('gov') }),
          z.object({ type: z.literal('research') }),
          z.object({ type: z.literal('pdf') }),
        ]),
      )
      .meta({
        description:
          'Categories to filter results by. Defaults to [], which means results will not be filtered by any categories.',
      })
      .exactOptional(),
    includeDomains: z
      .array(z.hostname())
      .meta({
        description:
          'Restricts search results to the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with excludeDomains.',
      })
      .exactOptional(),
    excludeDomains: z
      .array(z.hostname())
      .meta({
        description:
          'Excludes search results from the specified domains. Domains should be hostnames only, without protocol or path. Cannot be used with includeDomains.',
      })
      .exactOptional(),
    tbs: z
      .string()
      .meta({
        description:
          'Time-based search parameter. Supports predefined time ranges (`qdr:h`, `qdr:d`, `qdr:w`, `qdr:m`, `qdr:y`), custom date ranges (`cdr:1,cd_min:MM/DD/YYYY,cd_max:MM/DD/YYYY`), and sort by date (`sbd:1`). Values can be combined, e.g. `sbd:1,qdr:w`.',
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description:
          'Location parameter for search results (e.g. `San Francisco,California,United States`). For best results, set both this and the `country` parameter.',
      })
      .exactOptional(),
    country: z
      .string()
      .default('US')
      .meta({
        description:
          'ISO country code for geo-targeting search results (e.g. `US`). For best results, set both this and the `location` parameter.',
      })
      .exactOptional(),
    safe: z
      .boolean()
      .meta({
        description:
          'When `true`, filters explicit content from search results (SafeSearch). Omit to keep the default behavior, which does not apply the filter.',
      })
      .exactOptional(),
    timeout: z
      .int()
      .default(60000)
      .meta({ description: 'Timeout in milliseconds' })
      .exactOptional(),
    ignoreInvalidURLs: z
      .boolean()
      .default(false)
      .meta({
        description:
          'Excludes URLs from the search results that are invalid for other Firecrawl endpoints. This helps reduce errors if you are piping data from search into other Firecrawl API endpoints.',
      })
      .exactOptional(),
    highlights: z
      .boolean()
      .default(true)
      .meta({
        description:
          'Generate query-relevant highlights for search results. Set to false to return provider descriptions or snippets without highlighting.',
      })
      .exactOptional(),
    enterprise: z
      .array(z.enum(['anon', 'zdr']))
      .meta({
        description:
          'Enterprise search options for Zero Data Retention (ZDR). Use `["zdr"]` for end-to-end ZDR (10 credits / 10 results) or `["anon"]` for anonymized ZDR (2 credits / 10 results). Must be enabled for your team.',
      })
      .exactOptional(),
    scrapeOptions: ScrapeOptionsSchema.default({})
      .meta({ description: 'Options for scraping search results' })
      .exactOptional(),
    threatProtection: ThreatProtectionOverrideSchema.exactOptional(),
  }),
  response: z.object({
    success: z.boolean().exactOptional(),
    data: z
      .object({
        web: z
          .array(
            z.object({
              title: z.string().meta({ description: 'Title from search result' }).exactOptional(),
              description: z
                .string()
                .meta({ description: 'Description from search result' })
                .exactOptional(),
              url: z.string().meta({ description: 'URL of the search result' }).exactOptional(),
              markdown: z
                .string()
                .nullable()
                .meta({ description: 'Markdown content if scraping was requested' })
                .exactOptional(),
              html: z
                .string()
                .nullable()
                .meta({ description: 'HTML content if requested in formats' })
                .exactOptional(),
              rawHtml: z
                .string()
                .nullable()
                .meta({ description: 'Raw HTML content if requested in formats' })
                .exactOptional(),
              links: z
                .array(z.string())
                .meta({ description: 'Links found if requested in formats' })
                .exactOptional(),
              screenshot: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                })
                .exactOptional(),
              audio: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                })
                .exactOptional(),
              video: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                })
                .exactOptional(),
              metadata: z
                .object({
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  sourceURL: z
                    .string()
                    .meta({
                      description:
                        "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'The final URL of the page after all redirects have been followed.',
                    })
                    .exactOptional(),
                  statusCode: z.int().exactOptional(),
                  numPages: z
                    .int()
                    .meta({
                      description:
                        'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                    })
                    .exactOptional(),
                  totalPages: z
                    .int()
                    .meta({
                      description:
                        "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                    })
                    .exactOptional(),
                  error: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        images: z
          .array(
            z.object({
              title: z.string().meta({ description: 'Title from search result' }).exactOptional(),
              imageUrl: z.string().meta({ description: 'URL of the image' }).exactOptional(),
              imageWidth: z.int().meta({ description: 'Width of the image' }).exactOptional(),
              imageHeight: z.int().meta({ description: 'Height of the image' }).exactOptional(),
              url: z.string().meta({ description: 'URL of the search result' }).exactOptional(),
              position: z
                .int()
                .meta({ description: 'Position of the search result' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        news: z
          .array(
            z.object({
              title: z.string().meta({ description: 'Title of the article' }).exactOptional(),
              snippet: z.string().meta({ description: 'Snippet from the article' }).exactOptional(),
              url: z.string().meta({ description: 'URL of the article' }).exactOptional(),
              date: z.string().meta({ description: 'Date of the article' }).exactOptional(),
              imageUrl: z
                .string()
                .meta({ description: 'Image URL of the article' })
                .exactOptional(),
              position: z.int().meta({ description: 'Position of the article' }).exactOptional(),
              markdown: z
                .string()
                .nullable()
                .meta({ description: 'Markdown content if scraping was requested' })
                .exactOptional(),
              html: z
                .string()
                .nullable()
                .meta({ description: 'HTML content if requested in formats' })
                .exactOptional(),
              rawHtml: z
                .string()
                .nullable()
                .meta({ description: 'Raw HTML content if requested in formats' })
                .exactOptional(),
              links: z
                .array(z.string())
                .meta({ description: 'Links found if requested in formats' })
                .exactOptional(),
              screenshot: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Screenshot URL if requested in formats. Screenshots expire after 24 hours and can no longer be downloaded.',
                })
                .exactOptional(),
              audio: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
                })
                .exactOptional(),
              video: z
                .string()
                .nullable()
                .meta({
                  description:
                    'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
                })
                .exactOptional(),
              metadata: z
                .object({
                  title: z.string().exactOptional(),
                  description: z.string().exactOptional(),
                  sourceURL: z
                    .string()
                    .meta({
                      description:
                        "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
                    })
                    .exactOptional(),
                  url: z
                    .string()
                    .meta({
                      description:
                        'The final URL of the page after all redirects have been followed.',
                    })
                    .exactOptional(),
                  statusCode: z.int().exactOptional(),
                  numPages: z
                    .int()
                    .meta({
                      description:
                        'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
                    })
                    .exactOptional(),
                  totalPages: z
                    .int()
                    .meta({
                      description:
                        "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
                    })
                    .exactOptional(),
                  error: z.string().nullable().exactOptional(),
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        tools: z
          .array(DiscoveredToolSchema)
          .meta({
            description:
              'Tool contracts discovered from the Alexandria catalogue. Present when `alexandria` is among the sources or when `domainTools` was requested; up to `limit` results per discovery source (semantic matches from the `alexandria` source, domain matches from `domainTools`).',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'The search results. The arrays available will depend on the sources you specified in the request. By default, the `web` array will be returned.',
      })
      .exactOptional(),
    warning: z
      .string()
      .nullable()
      .meta({
        description:
          'Warning message if any issues occurred. Includes `Some tool discovery results are unavailable.` when Alexandria or domain tool discovery partially failed.',
      })
      .exactOptional(),
    id: z.string().meta({ description: 'The ID of the search job' }).exactOptional(),
    creditsUsed: z
      .int()
      .meta({ description: 'The number of credits used for the search' })
      .exactOptional(),
  }),
})

export const postSearchJobIdFeedbackHandler = defineHandler({
  param: z.object({ jobId: z.uuid() }),
  json: SearchFeedbackRequestSchema,
  response: FeedbackResponseSchema,
})

export const getSearchResearchPapersHandler = defineHandler({
  query: z.object({
    query: z.string().min(1),
    k: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(40)
      .exactOptional(),
    authors: z.string().exactOptional(),
    categories: z.string().exactOptional(),
    from: z.iso.date().exactOptional(),
    to: z.iso.date().exactOptional(),
  }),
  response: ResearchSearchPapersResponseSchema,
})

export const getSearchResearchPapersIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    query: z.string().min(1).exactOptional(),
    k: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(50),
      )
      .default(4)
      .exactOptional(),
  }),
  response: z.xor([ResearchPaperMetadataResponseSchema, ResearchReadPaperResponseSchema]),
})

export const getSearchResearchPapersIdSimilarHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    intent: z.string().min(1),
    mode: z.enum(['similar', 'citers', 'references']).default('similar').exactOptional(),
    k: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(500),
      )
      .default(40)
      .exactOptional(),
    rerank: z.stringbool().exactOptional(),
    anchor: z.string().exactOptional(),
  }),
  response: ResearchSimilarPapersResponseSchema,
})

export const getSearchDeveloperHandler = defineHandler({
  query: z.object({
    query: z.string().min(1),
    k: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['doc', 'issue', 'pull_request', 'readme'])),
      )
      .exactOptional(),
    repos: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    sources: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string().min(1).max(512)).max(20),
      )
      .exactOptional(),
    skills: z.literal('only').exactOptional(),
    passages: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(5),
      )
      .default(1)
      .exactOptional(),
    language: z
      .string()
      .meta({ examples: ['Rust'] })
      .exactOptional(),
    topic: z
      .string()
      .meta({ examples: ['async'] })
      .exactOptional(),
    license: z
      .string()
      .meta({ examples: ['MIT'] })
      .exactOptional(),
    min_stars: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    max_stars: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(0),
      )
      .exactOptional(),
    archived: z.stringbool().exactOptional(),
    fork: z.stringbool().exactOptional(),
  }),
  response: DeveloperSearchResponseSchema,
})

export const postSearchDeveloperHandler = defineHandler({
  json: z.object({
    query: z.string().min(1),
    k: z.int().min(1).max(100).default(10).exactOptional(),
    types: z.array(z.enum(['doc', 'issue', 'pull_request', 'readme'])).exactOptional(),
    repos: z
      .array(z.string())
      .meta({
        description:
          'Repository slugs to scope the repository half of the index to. Applies to the `issue`, `pull_request`, and `readme` types only. Sent together with `sources`, the two halves are combined rather than intersected. Returns 400 when no repository type is in `types`, reporting that `repos` cannot match any requested type and that you should add repository types or drop `repos`.',
      })
      .exactOptional(),
    sources: z
      .array(z.string().min(1).max(512))
      .max(20)
      .meta({
        description:
          'Documentation source ids to scope the documentation half to, at most 20. Applies to the `doc` type only. Not a fixed enum: ids reflect the documentation sites in the index and the set grows over time. Returns 400 with `sources cannot match any requested type; add doc or drop sources` when `doc` is not in `types`.',
      })
      .exactOptional(),
    skills: z
      .literal('only')
      .meta({ description: 'Set to `only` to limit the search to indexed agent-skill files.' })
      .exactOptional(),
    passages: z.int().min(1).max(5).default(1).exactOptional(),
    language: z
      .string()
      .meta({
        description:
          'Repository primary language, such as `Rust`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results. See [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
        examples: ['Rust'],
      })
      .exactOptional(),
    topic: z
      .string()
      .meta({
        description:
          'Repository topic, such as `async`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        examples: ['async'],
      })
      .exactOptional(),
    license: z
      .string()
      .meta({
        description:
          'Repository license, such as `MIT`. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
        examples: ['MIT'],
      })
      .exactOptional(),
    min_stars: z
      .int()
      .min(0)
      .meta({
        description:
          'Lower bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
      })
      .exactOptional(),
    max_stars: z
      .int()
      .min(0)
      .meta({
        description:
          'Upper bound on repository stars. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
      })
      .exactOptional(),
    archived: z
      .boolean()
      .meta({
        description:
          'Include or exclude archived repositories. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
      })
      .exactOptional(),
    fork: z
      .boolean()
      .meta({
        description:
          'Include or exclude forks. Applies to repository results only; sending it with no `sources` scope returns no `doc` results.',
      })
      .exactOptional(),
  }),
  response: DeveloperSearchResponseSchema,
})

export const getSearchGovHandler = defineHandler({
  query: z.object({
    query: z.string().min(1),
    k: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    jurisdiction: z
      .string()
      .regex(/^us(-[a-zA-Z]{2})?$/)
      .exactOptional(),
    court: z.string().min(1).exactOptional(),
    courtType: z
      .enum([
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
      ])
      .exactOptional(),
    cites: z.string().min(1).exactOptional(),
    domain: z.string().min(1).exactOptional(),
  }),
  response: GovSearchResponseSchema,
})

export const postSearchGovHandler = defineHandler({
  json: z.strictObject({
    query: z.string().min(1).meta({ description: 'Natural-language question or search phrase.' }),
    k: z
      .int()
      .min(1)
      .max(100)
      .default(10)
      .meta({ description: 'Number of results to return.' })
      .exactOptional(),
    jurisdiction: z
      .string()
      .regex(/^us(-[a-zA-Z]{2})?$/)
      .meta({
        description:
          'Keep only pages of one jurisdiction: `us` for federal, or `us-` plus a two-letter state or territory code, such as `us-ca` or `us-dc`.',
      })
      .exactOptional(),
    court: z
      .string()
      .min(1)
      .meta({
        description:
          'Keep only pages labeled for one court, by CourtListener court id, such as `scotus`, `ca9` or `nysd`.',
      })
      .exactOptional(),
    courtType: z
      .enum([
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
      ])
      .meta({
        description:
          'Keep only pages from one type of court: `federal-supreme`, `federal-appellate`, `federal-district`, `federal-bankruptcy`, `federal-special`, `military`, `state-supreme`, `state-appellate`, `state-trial`, `state-special`, `state-attorney-general`.',
      })
      .exactOptional(),
    cites: z
      .string()
      .min(1)
      .meta({
        description:
          'Keep only pages that cite one law or case, as a printed citation such as `42 U.S.C. § 1983` or `5 U.S. 137`, or a citation id such as `us:usc:42:1983`.',
      })
      .exactOptional(),
    domain: z
      .string()
      .min(1)
      .meta({ description: 'Keep only pages from one site, such as `irs.gov`.' })
      .exactOptional(),
  }),
  response: GovSearchResponseSchema,
})

export const getInteractHandler = defineHandler({
  query: z.object({ status: z.enum(['active', 'destroyed']).exactOptional() }),
  response: z.object({
    success: z.boolean().exactOptional(),
    sessions: z
      .array(
        z.object({
          id: z.string().exactOptional(),
          status: z.enum(['active', 'destroyed']).exactOptional(),
          cdpUrl: z.string().exactOptional(),
          liveViewUrl: z.string().exactOptional(),
          interactiveLiveViewUrl: z
            .string()
            .meta({
              description:
                'URL to interact with the interact session in real time (click, type, scroll)',
            })
            .exactOptional(),
          streamWebView: z.boolean().exactOptional(),
          createdAt: z.iso.datetime({ offset: true }).exactOptional(),
          lastActivity: z.iso.datetime({ offset: true }).exactOptional(),
        }),
      )
      .exactOptional(),
  }),
})

export const postInteractHandler = defineHandler({
  json: z.object({
    ttl: z
      .int()
      .min(30)
      .max(3600)
      .default(300)
      .meta({ description: 'Total time-to-live in seconds for the interact session' })
      .exactOptional(),
    activityTtl: z
      .int()
      .min(10)
      .max(3600)
      .meta({ description: 'Time in seconds before the session is destroyed due to inactivity' })
      .exactOptional(),
    streamWebView: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether to stream a live view of the browser' })
      .exactOptional(),
    blockAds: z
      .boolean()
      .default(true)
      .meta({
        description:
          "Enable ad and cookie popup blocking, as in scrape. Sessions started from a scrape with interact use the scrape's blockAds.",
      })
      .exactOptional(),
    profile: z
      .object({
        name: z
          .string()
          .min(1)
          .max(128)
          .meta({
            description: 'A name for the profile. Sessions with the same name share storage.',
          }),
        saveChanges: z
          .boolean()
          .default(true)
          .meta({
            description:
              'When true, browser state is saved back to the profile on close. Set to false to load existing data without writing. Multiple non-saving sessions are allowed but only one saving session at a time.',
          })
          .exactOptional(),
      })
      .meta({
        description:
          'Enable persistent storage across interact sessions. Data saved in one session can be loaded in a later session using the same name.',
      })
      .exactOptional(),
    location: z
      .strictObject({
        country: z
          .string()
          .meta({
            description: 'ISO 3166-1 alpha-2 country code, such as `GB` or `DE`. Case-insensitive.',
            examples: ['GB'],
          }),
      })
      .meta({
        description:
          "Country the session browses from. Defaults to the US. Sessions started from a scrape with interact use the scrape's location.",
      })
      .exactOptional(),
  }),
  response: z.object({
    success: z.boolean().exactOptional(),
    id: z.string().meta({ description: 'The unique session identifier' }).exactOptional(),
    cdpUrl: z
      .string()
      .meta({ description: 'WebSocket URL for Chrome DevTools Protocol access' })
      .exactOptional(),
    liveViewUrl: z
      .string()
      .meta({ description: 'URL to view the interact session in real time' })
      .exactOptional(),
    interactiveLiveViewUrl: z
      .string()
      .meta({
        description: 'URL to interact with the interact session in real time (click, type, scroll)',
      })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the session will expire based on TTL' })
      .exactOptional(),
  }),
})

export const postInteractSessionIdExecuteHandler = defineHandler({
  param: z.object({ sessionId: z.string() }),
  json: z.object({
    code: z
      .string()
      .min(1)
      .max(100000)
      .meta({ description: 'Code to execute in the browser sandbox' }),
    language: z
      .enum(['python', 'node', 'bash'])
      .default('node')
      .meta({
        description:
          'Language of the code to execute. Use `node` for JavaScript or `bash` for agent-browser CLI commands.',
      })
      .exactOptional(),
    timeout: z
      .int()
      .min(1)
      .max(300)
      .meta({ description: 'Execution timeout in seconds' })
      .exactOptional(),
  }),
  response: z.object({
    success: z.boolean().exactOptional(),
    stdout: z
      .string()
      .nullable()
      .meta({ description: 'Standard output from the code execution' })
      .exactOptional(),
    result: z
      .string()
      .nullable()
      .meta({ description: 'Standard output (alias for stdout)' })
      .exactOptional(),
    stderr: z
      .string()
      .nullable()
      .meta({ description: 'Standard error output from the code execution' })
      .exactOptional(),
    exitCode: z
      .int()
      .nullable()
      .meta({ description: 'Exit code of the executed process' })
      .exactOptional(),
    killed: z
      .boolean()
      .meta({ description: 'Whether the process was killed due to timeout' })
      .exactOptional(),
    error: z
      .string()
      .nullable()
      .meta({ description: 'Error message if the code raised an exception' })
      .exactOptional(),
  }),
})

export const deleteInteractSessionIdHandler = defineHandler({
  param: z.object({ sessionId: z.string() }),
  response: z.object({
    success: z.boolean().exactOptional(),
    sessionDurationMs: z
      .int()
      .meta({ description: 'Total session duration in milliseconds' })
      .exactOptional(),
    creditsBilled: z
      .number()
      .meta({ description: 'Number of credits billed for the session' })
      .exactOptional(),
  }),
})

export const postSupportAskHandler = defineHandler({
  json: SupportAskRequestSchema,
  response: SupportAskResponseSchema,
})

export const postFeedbackHandler = defineHandler({
  json: EndpointFeedbackRequestSchema,
  response: FeedbackResponseSchema,
})
