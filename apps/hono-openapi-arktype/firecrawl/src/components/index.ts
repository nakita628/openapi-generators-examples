import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AuditMetadataSchema = type({
  username: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('The username associated with the request.'),
  '+': 'reject',
})
  .describe(
    'User attribution included with SIEM logging events when SIEM Logging is enabled for the organization.',
  )
  .configure({ ref: 'AuditMetadata' })

export type AuditMetadata = typeof AuditMetadataSchema.infer

export const AgentTraceAgentSchema = type({
  id: 'string.uuid',
  role: "'orchestrator' | 'subagent' | 'system'",
  name: 'string',
  'parentId?': type('string.uuid').describe('ID of the parent agent (present on subagents).'),
})
  .describe('Identity of the agent that emitted the event.')
  .configure({ ref: 'AgentTraceAgent' })

export type AgentTraceAgent = typeof AgentTraceAgentSchema.infer

export const AgentTraceErrorSchema = type({
  code: "'cancelled' | 'credit_limit_reached' | 'parent_finished' | 'refused' | 'internal'",
  source: "'agent' | 'tool' | 'billing' | 'system'",
  retryable: 'boolean',
  message: 'string',
})
  .describe('Structured error attached to terminal and error events.')
  .configure({ ref: 'AgentTraceError' })

export type AgentTraceError = typeof AgentTraceErrorSchema.infer

export const AgentTraceArtifactSchema = type({
  kind: "'json' | 'markdown' | 'html' | 'screenshot' | 'text'",
  artifactId: 'string',
  'path?': type('string').describe('Workspace path of the artifact, e.g. /workspace/data.json.'),
  snapshotId: type('string.uuid').describe(
    "Pass to GET /agent/{jobId}/snapshots/{snapshotId} to fetch this snapshot's content.",
  ),
  change: "'init' | 'partial' | 'append' | 'modify' | 'update'",
  'changedFields?': 'string[]',
  'itemCount?': 'number.integer',
  'sourceToolCallId?': type('string').describe(
    'The tool call that produced this change, when applicable.',
  ),
})
  .describe('Descriptor for a change to an output artifact.')
  .configure({ ref: 'AgentTraceArtifact' })

export type AgentTraceArtifact = typeof AgentTraceArtifactSchema.infer

export const AgentTraceEventSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          schemaVersion: '1',
                          eventId: type('string.uuid').describe('Unique ID of this event.'),
                          runId: type('string.uuid').describe(
                            'The agent job ID this event belongs to.',
                          ),
                          occurredAt: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                          producerSequence: type('number.integer').describe(
                            'Monotonic sequence number from the emitting agent; order events by it.',
                          ),
                          agent: AgentTraceAgentSchema,
                          type: type("'run.started'").describe('Emitted when the run starts.'),
                        }),
                      ).or(
                        type({
                          schemaVersion: '1',
                          eventId: type('string.uuid').describe('Unique ID of this event.'),
                          runId: type('string.uuid').describe(
                            'The agent job ID this event belongs to.',
                          ),
                          occurredAt: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ),
                          producerSequence: type('number.integer').describe(
                            'Monotonic sequence number from the emitting agent; order events by it.',
                          ),
                          agent: AgentTraceAgentSchema,
                          type: type("'run.cancel_requested'").describe(
                            'Emitted when cancellation is requested (via DELETE /agent/{jobId}).',
                          ),
                          reason: "'user'",
                        }),
                      ),
                    ).or(
                      type({
                        schemaVersion: '1',
                        eventId: type('string.uuid').describe('Unique ID of this event.'),
                        runId: type('string.uuid').describe(
                          'The agent job ID this event belongs to.',
                        ),
                        occurredAt: type(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                        producerSequence: type('number.integer').describe(
                          'Monotonic sequence number from the emitting agent; order events by it.',
                        ),
                        agent: AgentTraceAgentSchema,
                        type: type("'run.finished'").describe('Terminal event for the run.'),
                        outcome:
                          "'succeeded' | 'failed' | 'cancelled' | 'refused' | 'credit_limit_reached'",
                        error: type(AgentTraceErrorSchema)
                          .or('null')
                          .describe(
                            'Null when outcome is succeeded; otherwise the structured error.',
                          ),
                      }),
                    ),
                  ).or(
                    type({
                      schemaVersion: '1',
                      eventId: type('string.uuid').describe('Unique ID of this event.'),
                      runId: type('string.uuid').describe(
                        'The agent job ID this event belongs to.',
                      ),
                      occurredAt: type(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                      producerSequence: type('number.integer').describe(
                        'Monotonic sequence number from the emitting agent; order events by it.',
                      ),
                      agent: AgentTraceAgentSchema,
                      type: type("'agent.started'").describe(
                        'Emitted when an agent (orchestrator or subagent) starts.',
                      ),
                    }),
                  ),
                ).or(
                  type({
                    schemaVersion: '1',
                    eventId: type('string.uuid').describe('Unique ID of this event.'),
                    runId: type('string.uuid').describe('The agent job ID this event belongs to.'),
                    occurredAt: type(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                    producerSequence: type('number.integer').describe(
                      'Monotonic sequence number from the emitting agent; order events by it.',
                    ),
                    agent: AgentTraceAgentSchema,
                    type: type("'agent.finished'").describe('Emitted when an agent finishes.'),
                    outcome: "'succeeded' | 'failed' | 'cancelled' | 'refused'",
                    durationMs: 'number.integer',
                    error: type(AgentTraceErrorSchema)
                      .or('null')
                      .describe('Null when outcome is succeeded; otherwise the structured error.'),
                  }),
                ),
              ).or(
                type({
                  schemaVersion: '1',
                  eventId: type('string.uuid').describe('Unique ID of this event.'),
                  runId: type('string.uuid').describe('The agent job ID this event belongs to.'),
                  occurredAt: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                  producerSequence: type('number.integer').describe(
                    'Monotonic sequence number from the emitting agent; order events by it.',
                  ),
                  agent: AgentTraceAgentSchema,
                  type: type("'browser.session.started'").describe(
                    'Emitted when a browser session starts.',
                  ),
                  sessionId: 'string',
                }),
              ),
            ).or(
              type({
                schemaVersion: '1',
                eventId: type('string.uuid').describe('Unique ID of this event.'),
                runId: type('string.uuid').describe('The agent job ID this event belongs to.'),
                occurredAt: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
                producerSequence: type('number.integer').describe(
                  'Monotonic sequence number from the emitting agent; order events by it.',
                ),
                agent: AgentTraceAgentSchema,
                type: type("'browser.session.finished'").describe(
                  'Emitted when a browser session finishes.',
                ),
                sessionId: 'string',
                durationMs: 'number.integer',
              }),
            ),
          ).or(
            type({
              schemaVersion: '1',
              eventId: type('string.uuid').describe('Unique ID of this event.'),
              runId: type('string.uuid').describe('The agent job ID this event belongs to.'),
              occurredAt: type(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
              producerSequence: type('number.integer').describe(
                'Monotonic sequence number from the emitting agent; order events by it.',
              ),
              agent: AgentTraceAgentSchema,
              type: type("'progress.reported'").describe(
                'Emitted when the orchestrator reports progress.',
              ),
              phase: "'planning' | 'working' | 'finalizing'",
              message: 'string',
            }),
          ),
        ).or(
          type({
            schemaVersion: '1',
            eventId: type('string.uuid').describe('Unique ID of this event.'),
            runId: type('string.uuid').describe('The agent job ID this event belongs to.'),
            occurredAt: type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            producerSequence: type('number.integer').describe(
              'Monotonic sequence number from the emitting agent; order events by it.',
            ),
            agent: AgentTraceAgentSchema,
            type: type("'reasoning.summary'").describe("A summary of the agent's reasoning."),
            text: 'string',
          }),
        ),
      ).or(
        type({
          schemaVersion: '1',
          eventId: type('string.uuid').describe('Unique ID of this event.'),
          runId: type('string.uuid').describe('The agent job ID this event belongs to.'),
          occurredAt: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          producerSequence: type('number.integer').describe(
            'Monotonic sequence number from the emitting agent; order events by it.',
          ),
          agent: AgentTraceAgentSchema,
          type: type("'tool_call.started'").describe('Emitted when a tool call starts.'),
          toolCallId: 'string',
          toolName: 'string',
          parameters: type('unknown').describe('The input passed to the tool (arbitrary JSON).'),
        }),
      ),
    ).or(
      type({
        schemaVersion: '1',
        eventId: type('string.uuid').describe('Unique ID of this event.'),
        runId: type('string.uuid').describe('The agent job ID this event belongs to.'),
        occurredAt: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        producerSequence: type('number.integer').describe(
          'Monotonic sequence number from the emitting agent; order events by it.',
        ),
        agent: AgentTraceAgentSchema,
        type: type("'tool_call.finished'").describe('Emitted when a tool call finishes.'),
        toolCallId: 'string',
        toolName: 'string',
        result: type('unknown').describe('The result returned by the tool (arbitrary JSON).'),
      }),
    ),
  ).or(
    type({
      schemaVersion: '1',
      eventId: type('string.uuid').describe('Unique ID of this event.'),
      runId: type('string.uuid').describe('The agent job ID this event belongs to.'),
      occurredAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      producerSequence: type('number.integer').describe(
        'Monotonic sequence number from the emitting agent; order events by it.',
      ),
      agent: AgentTraceAgentSchema,
      type: type("'artifact.updated'").describe('Emitted when an output artifact changes.'),
      artifact: AgentTraceArtifactSchema,
    }),
  ),
)
  .or(
    type({
      schemaVersion: '1',
      eventId: type('string.uuid').describe('Unique ID of this event.'),
      runId: type('string.uuid').describe('The agent job ID this event belongs to.'),
      occurredAt: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      producerSequence: type('number.integer').describe(
        'Monotonic sequence number from the emitting agent; order events by it.',
      ),
      agent: AgentTraceAgentSchema,
      type: type("'error.occurred'").describe(
        'Emitted when a non-fatal error occurs during the run.',
      ),
      error: AgentTraceErrorSchema,
    }),
  )
  .describe(
    'A canonical execution event from an agent run. Every event carries the envelope fields schemaVersion, eventId, runId, occurredAt, producerSequence and agent; the type field discriminates the variant. usage.recorded events are internal and never exposed, and agent.started events omit the model field.',
  )
  .configure({ ref: 'AgentTraceEvent' })

export type AgentTraceEvent = typeof AgentTraceEventSchema.infer

export const SuccessResponseSchema = type({ 'success?': 'boolean' }).configure({
  ref: 'SuccessResponse',
})

export type SuccessResponse = typeof SuccessResponseSchema.infer

export const MonitorScheduleSchema = type({
  'cron?': type('string').describe('Five-field cron expression. Minimum interval is 5 minutes.'),
  'text?': type('string').describe(
    'Natural language schedule. Supported examples include `every 30 minutes`, `every 15 minutes starting at :07`, `hourly`, `every 2 hours`, `daily`, `daily at 9:00`, `daily at 9am`, `daily at 5:30 PM`, and `weekly`.',
  ),
  'timezone?': type('string').describe('IANA timezone for the schedule.'),
})
  .describe('Schedule for monitor checks. Provide either `cron` or `text`.')
  .configure({ ref: 'MonitorSchedule' })

export type MonitorSchedule = typeof MonitorScheduleSchema.infer

export const MonitorWebhookSchema = type({
  url: type('string.url').describe('The URL to send monitor webhooks to.'),
  'headers?': type({ '[string]': 'string' }).describe('Headers to send to the webhook URL.'),
  'metadata?': type('unknown').describe('Custom metadata included in webhook payloads.'),
  'events?': type("'monitor.page' | 'monitor.check.completed'")
    .array()
    .describe('Monitor webhook events to receive. Defaults to all monitor events.'),
})
  .describe('Webhook destination for monitor page and check completion events.')
  .configure({ ref: 'MonitorWebhook' })

export type MonitorWebhook = typeof MonitorWebhookSchema.infer

export const MonitorNotificationSchema = type({
  'email?': type({
    'enabled?': 'boolean',
    'recipients?': type('string.email[]').and(type('unknown[] <= 25')),
    'includeDiffs?': type('boolean').describe('Include changed page details in email summaries.'),
  }),
}).configure({ ref: 'MonitorNotification' })

export type MonitorNotification = typeof MonitorNotificationSchema.infer

export const FormatsSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(
                            type(
                              type(
                                type(
                                  type(type({ type: "'markdown'" })).or(
                                    type({ type: "'summary'" }),
                                  ),
                                ).or(type({ type: "'html'" })),
                              ).or(type({ type: "'rawHtml'" })),
                            ).or(type({ type: "'rawBase64'" })),
                          ).or(type({ type: "'links'" })),
                        ).or(type({ type: "'images'" })),
                      ).or(
                        type({
                          type: "'attributes'",
                          selectors: type(
                            type({
                              selector: type('string').describe('CSS selector to find elements.'),
                              attribute: type('string').describe(
                                'Attribute name to extract (for example `data-vehicle-name` or `id`).',
                              ),
                              '+': 'reject',
                            }),
                          )
                            .array()
                            .describe('The elements and attributes to extract.'),
                        }).describe(
                          'Extract attribute values from the elements that match CSS selectors. Returns the values in the response `attributes` field.',
                        ),
                      ),
                    ).or(
                      type({
                        type: "'screenshot'",
                        'fullPage?': type('boolean').describe(
                          'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
                        ),
                        'quality?': type('number.integer').describe(
                          'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
                        ),
                        'viewport?': type({
                          width: type('number.integer').describe(
                            'The width of the viewport in pixels',
                          ),
                          height: type('number.integer').describe(
                            'The height of the viewport in pixels',
                          ),
                        }),
                      }),
                    ),
                  ).or(
                    type({
                      type: "'json'",
                      'schema?': type({}).describe(
                        'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
                      ),
                      'prompt?': type('string').describe('The prompt to use for the JSON output'),
                      'checkPromptInjection?': type('boolean').describe(
                        'Deprecated: use the top-level `checkPromptInjection` scrape option, which this value is merged into. Defaults to false.',
                      ),
                    }),
                  ),
                ).or(
                  type({
                    type: "'changeTracking'",
                    'modes?': type("'git-diff' | 'json'")
                      .array()
                      .describe(
                        "The mode to use for change tracking. 'git-diff' provides a detailed diff, and 'json' compares extracted JSON data.",
                      ),
                    'schema?': type({}).describe(
                      "Schema for JSON extraction when using 'json' mode. Defines the structure of data to extract and compare. Must conform to [JSON Schema](https://json-schema.org/).",
                    ),
                    'prompt?': type('string').describe(
                      "Prompt to use for change tracking when using 'json' mode. If not provided, the default prompt will be used.",
                    ),
                    'tag?': type('string | null').describe(
                      'Tag to use for change tracking. Tags can separate change tracking history into separate "branches", where change tracking with a specific tagwill only compare to scrapes made in the same tag. If not provided, the default tag (null) will be used.',
                    ),
                  }),
                ),
              ).or(type({ type: "'branding'" })),
            ).or(type({ type: "'product'" })),
          ).or(type({ type: "'menu'" })),
        ).or(
          type({ type: "'audio'" }).describe(
            'Extract audio (MP3) from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
          ),
        ),
      ).or(
        type({ type: "'video'" }).describe(
          'Extract best-quality video from supported video URLs, e.g. YouTube. Returns a signed GCS URL.',
        ),
      ),
    ).or(
      type({
        type: "'question'",
        question: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('The question to answer about the page. Maximum 10,000 characters.'),
      }).describe(
        'Ask a natural-language question about the page. Returns the answer in the response `answer` field.',
      ),
    ),
  ).or(
    type({
      type: "'highlights'",
      query: type('string')
        .narrow((data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'))
        .describe('The text-selection query to run against the page. Maximum 10,000 characters.'),
    }).describe(
      'Find relevant source text from the page. Returns the selected text in the response `highlights` field.',
    ),
  ),
)
  .array()
  .describe(
    "Output formats to include in the response. You can specify one or more formats, either as strings (e.g., `'markdown'`) or as objects with additional options (e.g., `{ type: 'json', schema: {...} }`). Some formats require specific options to be set. Example: `['markdown', { type: 'json', schema: {...} }]`.",
  )
  .configure({ ref: 'Formats' })

export type Formats = typeof FormatsSchema.infer

export const RedactPIIEntitySchema = type(
  "'PERSON' | 'EMAIL' | 'PHONE' | 'LOCATION' | 'FINANCIAL' | 'SECRET'",
)
  .describe('Public PII entity buckets supported by Firecrawl redaction.')
  .configure({ ref: 'RedactPIIEntity' })

export type RedactPIIEntity = typeof RedactPIIEntitySchema.infer

export const RedactPIIOptionsSchema = type({
  'mode?': type("'accurate' | 'aggressive' | 'fast'").describe(
    'Redaction strategy. `accurate` is model-only and optimized for precision, `aggressive` increases recall with additional heuristics, and `fast` uses heuristics without the model call.',
  ),
  'entities?': type(RedactPIIEntitySchema)
    .array()
    .describe(
      'Restrict redaction to these entity buckets. If omitted, all supported entities are redacted.',
    ),
  'replaceStyle?': type("'tag' | 'mask' | 'remove'").describe(
    '`tag` replaces spans with placeholders like `<EMAIL>`, `mask` replaces characters with `*`, and `remove` deletes the span text.',
  ),
  '+': 'reject',
})
  .describe('Tuning options for PII redaction.')
  .configure({ ref: 'RedactPIIOptions' })

export type RedactPIIOptions = typeof RedactPIIOptionsSchema.infer

export const ThreatProtectionOverrideSchema = type({
  'mode?': type("'off' | 'normal'").describe(
    'URL scanning mode for this request. `normal` checks URLs against Google Web Risk (+2 credits per URL scanned).',
  ),
  'riskScoreThreshold?': type('number.integer >= 0 & number.integer <= 100').describe(
    'Normalized risk score (0–100) at or above which a classifier verdict blocks the URL. Lower is stricter.',
  ),
  'blacklist?': type('string[]')
    .and(type('unknown[] <= 1000'))
    .describe(
      'Domains to always block, as plain domains (`example.com`) or wildcard globs (`*.example.com`). No protocol, path, or port.',
    ),
  'whitelist?': type('string[]')
    .and(type('unknown[] <= 1000'))
    .describe(
      'Domains to always allow, as plain domains or wildcard globs. Wins over every other rule.',
    ),
  'blockedTlds?': type('string[]')
    .and(type('unknown[] <= 1000'))
    .describe(
      'Top-level domains to block outright, lowercase without the leading dot (e.g. `zip`).',
    ),
  'failurePolicy?': type("'open' | 'closed'").describe(
    "What to do when the classifier can't be reached: `closed` blocks the request, `open` allows it.",
  ),
})
  .describe(
    "Per-request [Threat Protection](https://docs.firecrawl.dev/features/threat-protection) override. Fields you provide replace the corresponding fields of your organization's policy for this request only; omitted fields keep their organization-level values. Requires Threat Protection to be enabled for your team (enterprise feature) — otherwise the request is rejected with a 403. If your organization has disabled request overrides, any request that includes this object is rejected with a 403. If Threat Protection is enforced for your team, `mode` may not be set to `off`.",
  )
  .configure({ ref: 'ThreatProtectionOverride' })

export type ThreatProtectionOverride = typeof ThreatProtectionOverrideSchema.infer

export const ScrapeOptionsSchema = type({
  'formats?': FormatsSchema,
  'onlyMainContent?': type('boolean').describe(
    'Only return the main content of the page excluding headers, navs, footers, etc. This is a deterministic HTML-level filter applied before markdown is generated; no LLM is involved.',
  ),
  'onlyCleanContent?': type('boolean').describe(
    "Beta. Run an additional LLM-based pass over the generated markdown to remove residual boilerplate that `onlyMainContent` can miss (cookie banners, ad blocks, social share widgets, breadcrumbs, newsletter signups, comment sections, related-article lists). Headings, lists, tables, code blocks, image references, and inline links are preserved. Can be combined with `onlyMainContent` (the most common setup) or used on its own. Skipped with a warning when the markdown exceeds the cleaning model's output token limit (the original markdown is preserved). Not supported on zero-data-retention requests.",
  ),
  'includeTags?': type('string[]').describe('Tags to include in the output.'),
  'excludeTags?': type('string[]').describe('Tags to exclude from the output.'),
  'maxAge?': type('number.integer').describe(
    'Returns a cached version of the page if it is younger than this age in milliseconds. If a cached version of the page is older than this value, the page will be scraped. If you do not need extremely fresh data, enabling this can speed up your scrapes by 500%. Defaults to 2 days.',
  ),
  'minAge?': type('number.integer').describe(
    'When set, the request only checks the cache and never triggers a fresh scrape. The value is in milliseconds and specifies the minimum age the cached data must be. If matching cached data exists, it is returned instantly. If no cached data is found, a 404 with error code SCRAPE_NO_CACHED_DATA is returned. Set to 1 to accept any cached data regardless of age.',
  ),
  'headers?': type({}).describe(
    'Headers to send with the request. Can be used to send cookies, user-agent, etc.',
  ),
  'waitFor?': type('number.integer <= 60000').describe(
    "Specify a delay in milliseconds before fetching the content, allowing the page sufficient time to load. This waiting time is in addition to Firecrawl's smart wait feature.",
  ),
  'mobile?': type('boolean').describe(
    'Set to true if you want to emulate scraping from a mobile device. Useful for testing responsive pages and taking mobile screenshots.',
  ),
  'skipTlsVerification?': type('boolean').describe(
    'Skip TLS certificate verification when making requests.',
  ),
  'timeout?': type('number.integer >= 1000 & number.integer <= 300000').describe(
    'Timeout in milliseconds for the request. Minimum is 1000 (1 second). Default is 60000 (60 seconds). Maximum is 300000 (300 seconds).',
  ),
  'parsers?': type(
    type(
      type(
        type("'pdf' | 'image'").describe(
          'Shorthand for a parser object with default options. `"pdf"` is the same as `{ "type": "pdf" }`.',
        ),
      ).or(
        type({
          type: "'pdf'",
          'mode?': type("'fast' | 'auto' | 'ocr'").describe(
            'PDF parsing mode. "fast": text-based extraction only (embedded text, fastest). "auto" (default): attempts fast extraction first, falls back to OCR if needed. "ocr": forces OCR parsing on every page.',
          ),
          'maxPages?': type('number.integer >= 1 & number.integer <= 10000').describe(
            'Maximum number of pages to parse from the PDF. Must be a positive integer up to 10000.',
          ),
          'pages?': type('boolean').describe(
            'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
          ),
          'blocks?': type('boolean').describe(
            'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
          ),
          'pageMarkers?': type('boolean').describe(
            'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
          ),
          '+': 'reject',
        }),
      ),
    ).or(
      type({ type: "'image'", '+': 'reject' }).describe(
        'Image OCR parser. It has no options. The PDF options (`mode`, `maxPages`, `pages`, `blocks`, `pageMarkers`) do not apply to images.',
      ),
    ),
  )
    .array()
    .describe(
      'Controls how files are processed during scraping. Each item is a parser name (`"pdf"` or `"image"`) or a parser object. Both parsers are on by default.\n\n - **pdf**: PDF content is extracted and converted to markdown format, with billing based on the number of pages (1 credit per page).\n - **image**: Raster images (PNG, JPEG, JPEG 2000, TIFF, GIF, BMP, WebP, AVIF) are OCR\'d as one-page documents and converted to markdown. SVG and HEIC are not supported.\n\nIf you pass a list, parsers that are not in the list are off. For example, `["pdf"]` turns off image OCR, so image URLs fail as unsupported files. When an empty array is passed, the PDF file is returned in base64 encoding with a flat rate of 1 credit for the entire PDF.',
    ),
  'actions?': type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type({
                        type: type("'wait'").describe(
                          'Wait for a specified amount of milliseconds',
                        ),
                        milliseconds: type('number.integer >= 1').describe(
                          'Number of milliseconds to wait',
                        ),
                        '+': 'reject',
                      }),
                    ).or(
                      type({
                        type: type("'wait'").describe('Wait for a specific element to appear'),
                        selector: type('string').describe('CSS selector to wait for'),
                        '+': 'reject',
                      }),
                    ),
                  ).or(
                    type({
                      type: type("'screenshot'").describe(
                        "Take a screenshot. The links will be in the response's `actions.screenshots` array.",
                      ),
                      'fullPage?': type('boolean').describe(
                        'Whether to capture a full-page screenshot (ignores viewport.height) or limit to the current viewport.',
                      ),
                      'quality?': type('number.integer').describe(
                        'The quality of the screenshot, from 1 to 100. 100 is the highest quality.',
                      ),
                      'viewport?': type({
                        width: type('number.integer').describe(
                          'The width of the viewport in pixels',
                        ),
                        height: type('number.integer').describe(
                          'The height of the viewport in pixels',
                        ),
                      }),
                    }),
                  ),
                ).or(
                  type({
                    type: type("'click'").describe('Click on an element'),
                    selector: type('string').describe('Query selector to find the element by'),
                    'all?': type('boolean').describe(
                      'Clicks all elements matched by the selector, not just the first one. Does not throw an error if no elements match the selector.',
                    ),
                  }),
                ),
              ).or(
                type({
                  type: type("'write'").describe(
                    "Write text into an input field, text area, or contenteditable element. Note: You must first focus the element using a 'click' action before writing. The text will be typed character by character to simulate keyboard input.",
                  ),
                  text: type('string').describe('Text to type'),
                }),
              ),
            ).or(
              type({
                type: type("'press'").describe('Press a key on the page'),
                key: type('string').describe('Key to press'),
              }).describe(
                'Press a key on the page. See https://asawicki.info/nosense/doc/devices/keyboard/key_codes.html for key codes.',
              ),
            ),
          ).or(
            type({
              type: type("'scroll'").describe('Scroll the page or a specific element'),
              'direction?': type("'up' | 'down'").describe('Direction to scroll'),
              'selector?': type('string').describe('Query selector for the element to scroll'),
            }),
          ),
        ).or(
          type({
            type: type("'scrape'").describe(
              'Scrape the current page content, returns the url and the html.',
            ),
          }),
        ),
      ).or(
        type({
          type: type("'executeJavascript'").describe('Execute JavaScript code on the page'),
          script: type('string').describe('JavaScript code to execute'),
        }),
      ),
    ).or(
      type({
        type: type("'pdf'").describe(
          'Generate a PDF of the current page. The PDF will be returned in the `actions.pdfs` array of the response.',
        ),
        'format?': type(
          "'A0' | 'A1' | 'A2' | 'A3' | 'A4' | 'A5' | 'A6' | 'Letter' | 'Legal' | 'Tabloid' | 'Ledger'",
        ).describe('The page size of the resulting PDF'),
        'landscape?': type('boolean').describe(
          'Whether to generate the PDF in landscape orientation',
        ),
        'scale?': type('number').describe('The scale multiplier of the resulting PDF'),
      }),
    ),
  )
    .array()
    .describe('Actions to perform on the page before grabbing the content'),
  'location?': type({
    'country?': type('string')
      .and(/^[A-Z]{2}$/)
      .describe("ISO 3166-1 alpha-2 country code (e.g., 'US', 'AU', 'DE', 'JP')"),
    'languages?': type('string[]').describe(
      'Preferred languages and locales for the request in order of priority. Defaults to the language of the specified location. See https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language',
    ),
  }).describe(
    "Location settings for the request. When specified, this will use an appropriate proxy if available and emulate the corresponding language and timezone settings. Defaults to 'US' if not specified.",
  ),
  'removeBase64Images?': type('boolean').describe(
    "Removes all base 64 images from the markdown output, which may be overwhelmingly long. This does not affect html or rawHtml formats. The image's alt text remains in the output, but the URL is replaced with a placeholder.",
  ),
  'blockAds?': type('boolean').describe('Enables ad-blocking and cookie popup blocking.'),
  'proxy?': type("'basic' | 'enhanced' | 'auto'").describe(
    'Specifies the type of proxy to use.\n\n - **basic**: Proxies for scraping sites with none to basic anti-bot solutions. Fast and usually works.\n - **enhanced**: Enhanced proxies for scraping sites with advanced anti-bot solutions. Slower, but more reliable on certain sites. Billed at the same credit cost as basic.\n - **auto**: Firecrawl will automatically retry scraping with enhanced proxies if the basic proxy fails. Enhanced proxies carry no credit surcharge, so either way only the regular cost is billed.',
  ),
  'storeInCache?': type('boolean').describe(
    'If true, the page will be stored in the Firecrawl index and cache. Setting this to false is useful if your scraping activity may have data protection concerns. Using some parameters associated with sensitive scraping (e.g. actions, headers) will force this parameter to be false.',
  ),
  'lockdown?': type('boolean').describe(
    "If true, serves the request from Firecrawl's cache only and never makes an outbound request to the target URL. Designed for compliance-constrained or air-gapped environments where the scrape request itself could leak sensitive information. On cache miss, returns a 404 with error code SCRAPE_LOCKDOWN_CACHE_MISS (the URL is never logged on miss). Lockdown requests are treated as zero data retention. Default maxAge is extended to 2 years so existing cached pages remain eligible. Billed at 5 credits on hit, 1 credit on cache miss.",
  ),
  'checkPromptInjection?': type('boolean').describe(
    'When enabled, scans the page content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. Works with any format except rawBase64. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the scrape continues with a warning and the check is not billed.',
  ),
  'redactPII?': type('boolean')
    .or(RedactPIIOptionsSchema)
    .describe(
      'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
    ),
  'profile?': type({
    name: type('string')
      .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
      .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
      .describe(
        'A name for the profile. Scrapes with the same name share browser state (cookies, localStorage, sessions).',
      ),
    'saveChanges?': type('boolean').describe(
      'When true, browser state is saved back to the profile when the interact session stops. Set to false to load existing data without writing. Only one saving session is allowed at a time.',
    ),
  }).describe(
    'Enable persistent browser storage across scrape and interact sessions. Pass a profile when scraping to preserve cookies, localStorage, and session data. Sessions with the same profile name share browser state.',
  ),
  'threatProtection?': ThreatProtectionOverrideSchema,
  'auditMetadata?': AuditMetadataSchema,
}).configure({ ref: 'ScrapeOptions' })

export type ScrapeOptions = typeof ScrapeOptionsSchema.infer

export const MonitorTargetSchema = type(
  type(
    type({
      'id?': type('string.uuid').describe(
        'Optional stable ID for this target. Generated if omitted.',
      ),
      type: "'scrape'",
      urls: type('string.url[]').and(type('unknown[] >= 1')),
      'scrapeOptions?': ScrapeOptionsSchema,
    }),
  ).or(
    type({
      'id?': type('string.uuid').describe(
        'Optional stable ID for this target. Generated if omitted.',
      ),
      type: "'crawl'",
      url: 'string.url',
      'crawlOptions?': type({}).describe(
        'Crawl options such as `limit`, `maxDepth`, `includePaths`, and `excludePaths`.',
      ),
      'scrapeOptions?': ScrapeOptionsSchema,
    }),
  ),
)
  .or(
    type({
      'id?': type('string.uuid').describe(
        'Optional stable ID for this target. Generated if omitted.',
      ),
      type: "'search'",
      queries: type(
        type(
          type('string')
            .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 12'))
        .describe('Search queries to run on each check (1-12).'),
      'searchWindow?': type("'5m' | '15m' | '1h' | '6h' | '24h' | '7d'").describe(
        'Recency filter — only consider results published within this window.',
      ),
      'maxResults?': type('number.integer >= 1 & number.integer <= 50').describe(
        'Total results to evaluate per check, merged and deduped across all queries (a combined cap, not per-query).',
      ),
      'includeDomains?': type('string[]')
        .and(type('unknown[] <= 50'))
        .describe('Optional. Restrict results to these domains.'),
      'excludeDomains?': type('string[]')
        .and(type('unknown[] <= 50'))
        .describe('Optional. Drop results from these domains.'),
    }).describe(
      "Runs web search queries on each check and alerts on new results that match the monitor's goal. Requires a non-empty top-level `goal` on the monitor unless `judgeEnabled` is `false`.",
    ),
  )
  .configure({ ref: 'MonitorTarget' })

export type MonitorTarget = typeof MonitorTargetSchema.infer

export const MonitorCreateRequestSchema = type({
  name: type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  schedule: MonitorScheduleSchema,
  'webhook?': MonitorWebhookSchema,
  'notification?': MonitorNotificationSchema,
  targets: type(type(MonitorTargetSchema).array()).and(type('1 <= unknown[] <= 50')),
  'retentionDays?': 'number.integer >= 1 & number.integer <= 365',
  'goal?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  )
    .or('null')
    .describe(
      'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
    ),
  'judgeEnabled?': type('boolean').describe(
    'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
  ),
}).configure({ ref: 'MonitorCreateRequest' })

export type MonitorCreateRequest = typeof MonitorCreateRequestSchema.infer

export const MonitorUpdateRequestSchema = type({
  'name?': type('string').narrow(
    (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
  ),
  'schedule?': MonitorScheduleSchema,
  'webhook?': MonitorWebhookSchema,
  'notification?': MonitorNotificationSchema,
  'targets?': type(type(MonitorTargetSchema).array()).and(type('1 <= unknown[] <= 50')),
  'retentionDays?': 'number.integer >= 1 & number.integer <= 365',
  'goal?': type(
    type('string').narrow(
      (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
    ),
  )
    .or('null')
    .describe(
      'Plain-language goal used to judge whether changed pages are meaningful. If provided and `judgeEnabled` is omitted, judging is enabled automatically. Required (non-empty) when any target is a `search` target, unless `judgeEnabled` is `false`.',
    ),
  'judgeEnabled?': type('boolean').describe(
    'Whether to judge changed pages against `goal`. Requires a non-empty `goal` to run.',
  ),
  'status?': "'active' | 'paused'",
})
  .describe('Partial monitor update payload. Include at least one field.')
  .configure({ ref: 'MonitorUpdateRequest' })

export type MonitorUpdateRequest = typeof MonitorUpdateRequestSchema.infer

export const MonitorSummarySchema = type({
  'totalPages?': 'number.integer',
  'same?': 'number.integer',
  'changed?': 'number.integer',
  'new?': 'number.integer',
  'removed?': 'number.integer',
  'error?': 'number.integer',
}).configure({ ref: 'MonitorSummary' })

export type MonitorSummary = typeof MonitorSummarySchema.infer

export const MonitorSchema = type({
  'id?': 'string.uuid',
  'name?': 'string',
  'status?': "'active' | 'paused' | 'deleted'",
  'schedule?': type({ 'cron?': 'string', 'timezone?': 'string' }),
  'nextRunAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'lastRunAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'currentCheckId?': 'string.uuid | null',
  'targets?': type(MonitorTargetSchema).array(),
  'webhook?': MonitorWebhookSchema,
  'notification?': MonitorNotificationSchema,
  'retentionDays?': 'number.integer',
  'estimatedCreditsPerMonth?': type('number.integer | null').describe(
    'Upper-bound monthly credit estimate. When judging is enabled, actual usage may be lower because judge credits are only charged for changed pages that are judged.',
  ),
  'lastCheckSummary?': MonitorSummarySchema,
  'goal?': 'string | null',
  'judgeEnabled?': 'boolean',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'Monitor' })

export type Monitor = typeof MonitorSchema.infer

export const MonitorCheckSchema = type({
  'id?': 'string.uuid',
  'monitorId?': 'string.uuid',
  'status?':
    "'queued' | 'running' | 'completed' | 'failed' | 'partial' | 'skipped_overlap' | 'skipped_no_credits'",
  'trigger?': "'scheduled' | 'manual'",
  'scheduledFor?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'startedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'finishedAt?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'estimatedCredits?': type('number.integer | null').describe(
    'Upper-bound credits reserved for this check before Firecrawl knows how many pages changed and require judging.',
  ),
  'reservedCredits?': 'number.integer | null',
  'actualCredits?': type('number.integer | null').describe(
    'Final credits charged for this check after scrapes, crawls, and any changed-page judge calls complete.',
  ),
  'billingStatus?': 'string',
  'summary?': MonitorSummarySchema,
  'targetResults?': 'unknown[] | null',
  'notificationStatus?': type(type({})).or('null'),
  'error?': 'string | null',
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'MonitorCheck' })

export type MonitorCheck = typeof MonitorCheckSchema.infer

export const MonitorPageJudgmentSchema = type(
  type({
    'meaningful?': type('boolean').describe(
      'Whether the changed page is meaningful for the monitor goal.',
    ),
    'confidence?': "'high' | 'medium' | 'low'",
    'reason?': 'string',
    'meaningfulChanges?': type(
      type({
        'type?': "'added' | 'removed' | 'changed'",
        'before?': 'string | null',
        'after?': 'string | null',
        'reason?': 'string',
      }),
    )
      .array()
      .describe('Goal-relevant changes selected by the judge from the page diff.'),
  }),
)
  .or('null')
  .configure({ ref: 'MonitorPageJudgment' })

export type MonitorPageJudgment = typeof MonitorPageJudgmentSchema.infer

export const MonitorCheckPageSchema = type({
  'id?': 'string.uuid',
  'targetId?': 'string',
  'url?': 'string.url',
  'status?': "'same' | 'new' | 'changed' | 'removed' | 'error'",
  'previousScrapeId?': 'string.uuid | null',
  'currentScrapeId?': 'string.uuid | null',
  'statusCode?': 'number.integer | null',
  'error?': 'string | null',
  'metadata?': type(type({}))
    .or('null')
    .describe(
      'Extra per-page metadata. For search monitors this includes `searchStatus`, the finer-grained search disposition behind the top-level `status`: `alert` (maps to `new`), `already_seen`, `watching`, `ignored` (all map to `same`), or `skipped` (maps to `error`).',
    ),
  'judgment?': MonitorPageJudgmentSchema,
  'diff?': type(
    type({
      'text?': type('string').describe(
        'Unified markdown diff. Present on markdown-only and mixed-mode monitors.',
      ),
      'json?': type({}).describe(
        'For markdown-only monitors, a parseDiff AST `{ files: [...] }`. For JSON-extraction (and mixed-mode) monitors, a per-field `{ previous, current }` map keyed by the JSON path into the extraction (e.g. `plans[0].price`).',
      ),
    }),
  )
    .or('null')
    .describe(
      "Inline diff artifact when the page changed. The shape depends on what the monitor's scrapeOptions.formats asked for. Markdown-only monitors populate both `text` (unified diff) and `json` (parseDiff AST). JSON-extraction monitors populate `json` as a per-field `{previous, current}` map keyed by JSON path. Mixed-mode monitors (`changeTracking` with both `json` and `git-diff` modes) populate both `text` (markdown sidecar) and `json` (per-field diff).",
    ),
  'snapshot?': type(
    type({
      'json?': type({}).describe(
        "The full structured JSON extracted on this run, matching the schema/prompt declared on the target's `changeTracking` format.",
      ),
    }),
  )
    .or('null')
    .describe(
      'Snapshot of the current JSON extraction at this run. Present on JSON-extraction and mixed-mode monitors; absent for markdown-only monitors.',
    ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'MonitorCheckPage' })

export type MonitorCheckPage = typeof MonitorCheckPageSchema.infer

export const MonitorResponseSchema = type({
  'success?': 'boolean',
  'data?': MonitorSchema,
}).configure({ ref: 'MonitorResponse' })

export type MonitorResponse = typeof MonitorResponseSchema.infer

export const MonitorListResponseSchema = type({
  'success?': 'boolean',
  'data?': type(MonitorSchema).array(),
}).configure({ ref: 'MonitorListResponse' })

export type MonitorListResponse = typeof MonitorListResponseSchema.infer

export const MonitorRunResponseSchema = type({
  'success?': 'boolean',
  'id?': 'string.uuid',
  'data?': MonitorCheckSchema,
}).configure({ ref: 'MonitorRunResponse' })

export type MonitorRunResponse = typeof MonitorRunResponseSchema.infer

export const MonitorCheckListResponseSchema = type({
  'success?': 'boolean',
  'data?': type(MonitorCheckSchema).array(),
}).configure({ ref: 'MonitorCheckListResponse' })

export type MonitorCheckListResponse = typeof MonitorCheckListResponseSchema.infer

export const MonitorCheckDetailResponseSchema = type({
  'success?': 'boolean',
  'next?': type('string | null').describe(
    'URL to fetch the next page of monitor check page results, if any.',
  ),
  'data?': type(MonitorCheckSchema).and(
    type({
      'pages?': type(MonitorCheckPageSchema).array(),
      'next?': type('string | null').describe(
        'URL to fetch the next page of monitor check page results, if any.',
      ),
    }),
  ),
}).configure({ ref: 'MonitorCheckDetailResponse' })

export type MonitorCheckDetailResponse = typeof MonitorCheckDetailResponseSchema.infer

export const ParseFormatsSchema = type(
  type(
    type(
      type(
        type(
          type(type(type({ type: "'markdown'" })).or(type({ type: "'summary'" }))).or(
            type({ type: "'html'" }),
          ),
        ).or(type({ type: "'rawHtml'" })),
      ).or(type({ type: "'links'" })),
    ).or(type({ type: "'images'" })),
  ).or(
    type({
      type: "'json'",
      'schema?': type({}).describe(
        'The schema to use for the JSON output. Must conform to [JSON Schema](https://json-schema.org/).',
      ),
      'prompt?': type('string').describe('The prompt to use for the JSON output'),
    }),
  ),
)
  .array()
  .describe(
    'Output formats supported for `/parse` uploads. Browser-rendering formats and change tracking are not supported.',
  )
  .configure({ ref: 'ParseFormats' })

export type ParseFormats = typeof ParseFormatsSchema.infer

export const ParseOptionsSchema = type({
  'formats?': ParseFormatsSchema,
  'onlyMainContent?': type('boolean').describe(
    'Only return the main content of the page excluding headers, navs, footers, etc.',
  ),
  'includeTags?': type('string[]').describe('Tags to include in the output.'),
  'excludeTags?': type('string[]').describe('Tags to exclude from the output.'),
  'headers?': type({}).describe('Headers to send when additional network requests are required.'),
  'timeout?': type('number.integer <= 300000').describe(
    'Timeout in milliseconds for the request. Default is 30000 (30 seconds). Maximum is 300000 (300 seconds).',
  ),
  'parsers?': type(
    type({
      type: "'pdf'",
      'mode?': type("'fast' | 'auto' | 'ocr'").describe(
        'PDF parsing mode. "fast": text-only extraction. "auto": text-first with OCR fallback. "ocr": OCR on every page.',
      ),
      'maxPages?': type('number.integer >= 1 & number.integer <= 10000').describe(
        'Maximum number of pages to parse from the PDF.',
      ),
      'pages?': type('boolean').describe(
        'Include physical per-page markdown alongside the document markdown. Populates the `pages` field on the document as an array of { pageNumber, markdown }. No additional cost.',
      ),
      'blocks?': type('boolean').describe(
        'Include per-page typed layout blocks alongside the document markdown. Populates the `blocks` field on the document: typed blocks (title, section_header, text, table, formula, figure, caption, ...) with normalized bounding boxes, reading order, character-span links into the markdown, and per-block confidence. No additional cost.',
      ),
      'pageMarkers?': type('boolean').describe(
        'Annotate page breaks in the document markdown: pages are joined with `\\n\\n---\\n\\n<!-- page N -->\\n\\n`, where N is the 1-based physical page of the content that follows. Markers appear between pages only (no leading marker for page 1), and numbering may skip pages merged across a page break — use `pages: true` when every physical page is needed. No new response field; no additional cost.',
      ),
      '+': 'reject',
    }),
  )
    .array()
    .describe('Controls file parser behavior when relevant (for example PDF parser mode).'),
  'skipTlsVerification?': type('boolean').describe(
    'Skip TLS certificate verification when making requests.',
  ),
  'removeBase64Images?': type('boolean').describe(
    'Remove base64-encoded images from output and keep alt text placeholders.',
  ),
  'blockAds?': type('boolean').describe('Enable ad and cookie popup blocking.'),
  'checkPromptInjection?': type('boolean').describe(
    'When enabled, scans the parsed content for prompt injection attempts before any LLM-backed format (such as json, summary or question) runs. If an injection is detected, the request fails with a 403 and error code SCRAPE_PROMPT_INJECTION_DETECTED. Adds 4 credits when the check runs. If the check cannot scan all of the content, the parse continues with a warning and the check is not billed.',
  ),
  'redactPII?': type('boolean')
    .or(RedactPIIOptionsSchema)
    .describe(
      'Redact personally identifiable information from returned markdown. Pass `true` to use defaults, or an object to tune mode, entities, and replacement style.',
    ),
  'proxy?': type("'basic' | 'auto'").describe(
    'Proxy mode for parse uploads. `/parse` supports only `basic` and `auto`.',
  ),
  'origin?': type('string').describe('Origin identifier for analytics and logging.'),
  'integration?': type('string | null').describe('Optional integration identifier.'),
  'auditMetadata?': AuditMetadataSchema,
  'zeroDataRetention?': type('boolean').describe(
    'If true, this will enable zero data retention for this parse. To enable this feature, please contact help@firecrawl.dev',
  ),
})
  .describe('Optional parse options sent as JSON in the multipart `options` field.')
  .configure({ ref: 'ParseOptions' })

export type ParseOptions = typeof ParseOptionsSchema.infer

export const DiscoveredToolSchema = type({
  'id?': type('string').describe(
    "The tool's identifier, formatted as `provider/capability`. Omitted when `toolDetail` is `compact`.",
  ),
  provider: type('string').describe('The catalogued provider.'),
  capability: type('string').describe('The provider-relative capability.'),
  'name?': type('string').describe(
    'Human-readable name of the tool. Omitted when `toolDetail` is `compact`.',
  ),
  description: type('string').describe('Human-readable description of what the tool does.'),
  'creditsCost?': type('number.integer >= 0').describe(
    'Credits charged per execution of this tool. Omitted when `toolDetail` is `compact`.',
  ),
  'perRecord?': type('boolean').describe(
    'Whether `creditsCost` is charged per record returned rather than per call. Omitted when `toolDetail` is `compact`.',
  ),
  'options?': type(
    type({
      'name?': type('string').describe('The option name.'),
      'type?': type('string').describe("The option's data type."),
      '+': 'delete',
    }),
  )
    .array()
    .describe("The capability's accepted options. Present only when `toolDetail` is `full`."),
  'response?': type({
    'about?': type('string').describe('Human-readable description of the response payload.'),
    'key?': type('string').describe(
      'The key under which the primary payload is returned, when applicable.',
    ),
    'fields?': type('unknown[]').describe("The response's documented fields."),
    '+': 'delete',
  }).describe(
    "Description of the shape of a successful response's `data`. Present only when `toolDetail` is `full`.",
  ),
  'matchedBy?': type("'semantic' | 'domain'")
    .array()
    .describe('Why this tool was surfaced. Omitted when `toolDetail` is `compact`.'),
  'matchedUrls?': type('string[]').describe(
    'URLs whose domain matched this tool, when matched by domain. Omitted when `toolDetail` is `compact`.',
  ),
  '+': 'delete',
})
  .describe(
    'A catalogued provider tool discovered via Alexandria, semantic search, or domain matching. The `toolDetail` request parameter sets which fields appear: `compact` returns only `provider`, `capability`, and `description`; `summary` adds the other fields except `options` and `response`; `full` also adds `options`, `response`, and `examples`.',
  )
  .configure({ ref: 'DiscoveredTool' })

export type DiscoveredTool = typeof DiscoveredToolSchema.infer

export const ScrapeResponseSchema = type({
  'success?': 'boolean',
  'data?': type({
    'markdown?': 'string',
    'pages?': type(
      type(
        type({
          'pageNumber?': type('number.integer').describe('1-based physical PDF page number.'),
          'markdown?': 'string',
        }),
      ).array(),
    )
      .or('null')
      .describe(
        'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
      ),
    'blocks?': type(
      type(
        type({
          'pageNumber?': type('number.integer').describe('1-based physical PDF page number.'),
          'width?': type('number | null').describe(
            'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
          ),
          'height?': type('number | null').describe(
            'Page render height in px. Null for pages that never rendered.',
          ),
          'status?': type('string').describe('Page-level rollup: ok | partial | failed.'),
          'items?': type(
            type({
              'id?': type('string').describe(
                'Stable within a response: p<page>.b<index in reading order>.',
              ),
              'type?': type('string').describe(
                'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
              ),
              'label?': type('string | null').describe(
                'Raw layout-model label, passthrough for forward compatibility.',
              ),
              'bbox?': type(type('number[]').and(type('unknown[] == 4')))
                .or('null')
                .describe(
                  '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                ),
              'content?': type('string').describe(
                'Markdown fragment this block contributed to the document markdown.',
              ),
              'markdownSpan?': type(type('number.integer[]').and(type('unknown[] == 2')))
                .or('null')
                .describe(
                  "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                ),
              'readingOrder?': 'number.integer',
              'source?': type('string | null').describe(
                'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
              ),
              'confidence?': type({
                'layout?': type('number | null').describe(
                  'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                ),
                'ocr?': type('number | null').describe(
                  'Text confidence when the source path provides one; null otherwise.',
                ),
              }),
            }),
          ).array(),
        }),
      ).array(),
    )
      .or('null')
      .describe(
        'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
      ),
    'summary?': type('string | null').describe('Summary of the page if `summary` is in `formats`'),
    'html?': type('string | null').describe(
      'Cleaned HTML of the page if `html` is in `formats`. Removes `<script>`, `<style>`, `<noscript>`, `<meta>`, and `<head>` tags; converts relative URLs to absolute; resolves responsive image `srcset` to the largest version. Respects `onlyMainContent`, `includeTags`, and `excludeTags` filters.',
    ),
    'rawHtml?': type('string | null').describe(
      'The exact, unmodified HTML as received from the page if `rawHtml` is in `formats`. No cleaning or filtering is applied.',
    ),
    'rawBase64?': type('string | null').describe(
      'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
    ),
    'screenshot?': type('string | null').describe(
      'Screenshot of the page if `screenshot` is in `formats`. Screenshots expire after 24 hours and can no longer be downloaded.',
    ),
    'audio?': type('string | null').describe(
      'Signed URL to the extracted MP3 audio file if `audio` is in `formats`. The signed URL expires after 1 hour.',
    ),
    'video?': type('string | null').describe(
      'Signed URL to the extracted video file if `video` is in `formats`. The signed URL expires after 1 hour.',
    ),
    'answer?': type('string | null').describe(
      'Natural-language answer to the question supplied via the `question` format. Only present if a `question` format object was included in `formats`.',
    ),
    'highlights?': type('string | null').describe(
      'Relevant source text selected by the `highlights` format. Only present if a `highlights` format object was included in `formats`.',
    ),
    'links?': type('string[]').describe('List of links on the page if `links` is in `formats`'),
    'attributes?': type(
      type({ 'selector?': 'string', 'attribute?': 'string', 'values?': 'string[]' }),
    )
      .array()
      .describe(
        'Attribute values extracted by the `attributes` format. Only present if an `attributes` format object was included in `formats`.',
      ),
    'actions?': type(
      type({
        'screenshots?': type('string.url[]').describe(
          'Screenshot URLs, in the same order as the screenshot actions provided.',
        ),
        'scrapes?': type(type({ 'url?': 'string', 'html?': 'string' }))
          .array()
          .describe('Scrape contents, in the same order as the scrape actions provided.'),
        'javascriptReturns?': type(type({ 'type?': 'string', 'value?': 'unknown' }))
          .array()
          .describe(
            'JavaScript return values, in the same order as the executeJavascript actions provided.',
          ),
        'pdfs?': type('string[]').describe(
          'PDFs generated, in the same order as the pdf actions provided.',
        ),
      }),
    )
      .or('null')
      .describe(
        'Results of the actions specified in the `actions` parameter. Only present if the `actions` parameter was provided in the request',
      ),
    'metadata?': type({
      'title?': type('string | string[]').describe(
        'Title extracted from the page, can be a string or array of strings',
      ),
      'description?': type('string | string[]').describe(
        'Description extracted from the page, can be a string or array of strings',
      ),
      'language?': type('string | string[] | null').describe(
        'Language extracted from the page, can be a string or array of strings',
      ),
      'sourceURL?': type('string.url').describe(
        "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
      ),
      'url?': type('string.url').describe(
        'The final URL of the page after all redirects have been followed.',
      ),
      'keywords?': type('string | string[]').describe(
        'Keywords extracted from the page, can be a string or array of strings',
      ),
      'ogLocaleAlternate?': type('string[]').describe('Alternative locales for the page'),
      '<any other metadata> ?': type('string | string[]').describe(
        'Other metadata extracted from HTML, can be a string or array of strings',
      ),
      'statusCode?': type('number.integer').describe('The status code of the page'),
      'numPages?': type('number.integer').describe(
        'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
      ),
      'totalPages?': type('number.integer').describe(
        "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
      ),
      'contentType?': type('string').describe(
        'The content type (MIME type) of the page, e.g. text/html, application/pdf',
      ),
      'error?': type('string | null').describe('The error message of the page'),
      'concurrencyLimited?': type('boolean').describe(
        'Whether this scrape was throttled due to team concurrency limits',
      ),
      'concurrencyQueueDurationMs?': type('number').describe(
        'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
      ),
      'provider?': type({
        'id?': type('string').describe('The provider that returned the data.'),
        'creditsCost?': type('number.integer').describe('What that access cost, in credits.'),
        'steps?': type(
          type({
            'provider?': 'string',
            'status?': "'matched' | 'not_found' | 'error'",
            'creditsCost?': 'number.integer',
          }),
        )
          .array()
          .describe('Each provider tried, in order.'),
      }).describe('Set when a third-party data provider served the URL.'),
    }),
    'warning?': type('string | null').describe(
      'Can be displayed when using LLM Extraction. Warning message will let you know any issues with the extraction.',
    ),
    'changeTracking?': type(
      type({
        'previousScrapeAt?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        )
          .or('null')
          .describe(
            'The timestamp of the previous scrape that the current page is being compared against. Null if no previous scrape exists.',
          ),
        'changeStatus?': type("'new' | 'same' | 'changed' | 'removed'").describe(
          "The result of the comparison between the two page versions. 'new' means this page did not exist before, 'same' means content has not changed, 'changed' means content has changed, 'removed' means the page was removed.",
        ),
        'visibility?': type("'visible' | 'hidden'").describe(
          "The visibility of the current page/URL. 'visible' means the URL was discovered through an organic route (links or sitemap), 'hidden' means the URL was discovered through memory from previous crawls.",
        ),
        'diff?': type('string | null').describe(
          "Git-style diff of changes when using 'git-diff' mode. Only present when the mode is set to 'git-diff'.",
        ),
        'json?': type(type({}))
          .or('null')
          .describe(
            "JSON comparison results when using 'json' mode. Only present when the mode is set to 'json'. This will emit a list of all the keys and their values from the `previous` and `current` scrapes based on the type defined in the `schema`. Example [here](/features/change-tracking)",
          ),
      }),
    )
      .or('null')
      .describe(
        'Change tracking information if `changeTracking` is in `formats`. Only present when the `changeTracking` format is requested.',
      ),
    'branding?': type(
      type({
        'colorScheme?': type("'light' | 'dark'").describe('The detected color scheme of the page.'),
        'logo?': type('string | null').describe('URL of the primary logo.'),
        'colors?': type(
          type({
            'primary?': type('string').describe('Primary brand color (hex).'),
            'secondary?': type('string').describe('Secondary brand color (hex).'),
            'accent?': type('string').describe('Accent color (hex).'),
            'background?': type('string').describe('Background color (hex).'),
            'textPrimary?': type('string').describe('Primary text color (hex).'),
            'textSecondary?': type('string').describe('Secondary text color (hex).'),
            'link?': type('string').describe('Link color (hex).'),
            'success?': type('string').describe('Success/positive color (hex).'),
            'warning?': type('string').describe('Warning color (hex).'),
            'error?': type('string').describe('Error/danger color (hex).'),
          }),
        )
          .or('null')
          .describe('Brand colors extracted from the page.'),
        'fonts?': type(
          type(type({ 'family?': type('string').describe('Font family name.') })).array(),
        )
          .or('null')
          .describe('Array of font families used on the page.'),
        'typography?': type(
          type({
            'fontFamilies?': type({
              'primary?': type('string').describe('Primary font family.'),
              'heading?': type('string').describe('Heading font family.'),
              'code?': type('string').describe('Code/monospace font family.'),
            }).describe('Font families by role.'),
            'fontSizes?': type({
              'h1?': 'string',
              'h2?': 'string',
              'h3?': 'string',
              'body?': 'string',
            }).describe('Font sizes for different text levels.'),
            'fontWeights?': type({
              'light?': 'number.integer',
              'regular?': 'number.integer',
              'medium?': 'number.integer',
              'bold?': 'number.integer',
            }).describe('Font weight definitions.'),
            'lineHeights?': type({ 'heading?': 'string', 'body?': 'string' }).describe(
              'Line height values for different text types.',
            ),
          }),
        )
          .or('null')
          .describe('Detailed typography information.'),
        'spacing?': type(
          type({
            'baseUnit?': type('number.integer').describe('Base spacing unit in pixels.'),
            'borderRadius?': type('string').describe('Default border radius.'),
            'padding?': type({}).describe('Padding values.'),
            'margins?': type({}).describe('Margin values.'),
          }),
        )
          .or('null')
          .describe('Spacing and layout information.'),
        'components?': type(
          type({
            'buttonPrimary?': type({
              'background?': 'string',
              'textColor?': 'string',
              'borderRadius?': 'string',
            }).describe('Primary button styles.'),
            'buttonSecondary?': type({
              'background?': 'string',
              'textColor?': 'string',
              'borderColor?': 'string',
              'borderRadius?': 'string',
            }).describe('Secondary button styles.'),
            'input?': type({}).describe('Input field styles.'),
          }),
        )
          .or('null')
          .describe('UI component styles.'),
        'icons?': type(type({})).or('null').describe('Icon style information.'),
        'images?': type(
          type({
            'logo?': type('string').describe('Logo image URL.'),
            'favicon?': type('string').describe('Favicon URL.'),
            'ogImage?': type('string').describe('Open Graph image URL.'),
          }),
        )
          .or('null')
          .describe('Brand images.'),
        'animations?': type(type({})).or('null').describe('Animation and transition settings.'),
        'layout?': type(type({}))
          .or('null')
          .describe('Layout configuration (grid, header/footer heights).'),
        'personality?': type(type({}))
          .or('null')
          .describe('Brand personality traits (tone, energy, target audience).'),
      }),
    )
      .or('null')
      .describe(
        'Branding information extracted from the page if `branding` is in `formats`. Includes colors, fonts, typography, spacing, components, and more.',
      ),
    'product?': type(
      type({
        title: type('string').describe('The product title.'),
        'brand?': type('string').describe('The product brand or manufacturer.'),
        'category?': type('string').describe(
          "The product category, optionally as a breadcrumb path (e.g. 'Electronics > Audio > Headphones').",
        ),
        url: type('string').describe('The canonical URL of the product page.'),
        'description?': type('string').describe('The product description.'),
        variants: type(
          type({
            'id?': type('string').describe('The variant identifier.'),
            'sku?': type('string').describe('The variant SKU.'),
            'title?': type('string').describe('The variant title.'),
            'values?': type({ '[string]': 'string' }).describe(
              'The variant option values (e.g. { "color": "Black" }).',
            ),
            'price?': type({
              amount: type('number').describe('The numeric price amount.'),
              'currency?': type('string').describe("The ISO 4217 currency code (e.g. 'USD')."),
              'formatted?': type('string').describe(
                "The price formatted for display (e.g. '$199.99').",
              ),
            }).describe('The current price of the variant.'),
            'sale?': type({
              originalPrice: type({
                amount: type('number').describe('The numeric price amount.'),
                'currency?': type('string').describe("The ISO 4217 currency code (e.g. 'USD')."),
                'formatted?': type('string').describe(
                  "The price formatted for display (e.g. '$249.99').",
                ),
              }).describe('The original (pre-discount) price of the variant.'),
            }).describe(
              'Sale/discount information for the variant, present when the variant is discounted.',
            ),
            availability: type({
              inStock: type('boolean | null').describe(
                'true when the page says the variant is in stock, false when it says it is out of stock, and null when the page does not state stock.',
              ),
              'text?': type('string').describe(
                "Human-readable availability text (e.g. 'In Stock').",
              ),
            }).describe('The availability of the variant. Always present on a variant.'),
            'images?': type(
              type({
                url: type('string').describe('Image URL.'),
                'alt?': type('string').describe('Alternative text for the image.'),
              }),
            )
              .array()
              .describe('Variant images.'),
          }),
        )
          .array()
          .describe('Product variants (e.g. different colors or sizes).'),
      }),
    )
      .or('null')
      .describe(
        'Product information extracted from the page if `product` is in `formats`. Includes title, brand, category, description, and variants. Pricing, availability, and images live on each variant.',
      ),
    'menu?': type(
      type({
        isMenu: type('boolean').describe('Whether the page was identified as a menu.'),
        'confidence?': type('number').describe(
          'A confidence score between 0 and 1 for the menu extraction.',
        ),
        'merchant?': type({
          name: type('string').describe('The merchant name.'),
          'type?': type('string').describe("The merchant type (e.g. 'restaurant')."),
        }).describe('The merchant the menu belongs to.'),
        'currency?': type('string').describe(
          "The ISO 4217 currency code for the menu (e.g. 'USD'), reported only when the page sources it.",
        ),
        sections: type(
          type({
            'id?': type('string').describe('The section identifier.'),
            name: type('string').describe('The section name.'),
            'description?': type('string | null').describe('The section description.'),
            items: type(
              type({
                'id?': type('string').describe('The item identifier.'),
                name: type('string').describe('The item name.'),
                'description?': type('string | null').describe('The item description.'),
                'images?': type(
                  type({
                    url: type('string').describe('Image URL.'),
                    'alt?': type('string | null').describe('Alternative text for the image.'),
                  }),
                )
                  .array()
                  .describe('Item images.'),
                'price?': type({
                  amount: type('number').describe('The numeric price amount.'),
                  'currency?': type('string').describe("The ISO 4217 currency code (e.g. 'USD')."),
                  'formatted?': type('string').describe(
                    "The price formatted for display (e.g. '$7.99').",
                  ),
                }).describe('The price of the item.'),
                'availability?': type({
                  inStock: type('boolean').describe('Whether the item is available.'),
                  'text?': type('string | null').describe('Human-readable availability text.'),
                }).describe('The availability of the item.'),
                'dietary?': type('string[]').describe(
                  "Dietary tags for the item (e.g. ['vegetarian']).",
                ),
                'calories?': type('number | null').describe("The item's calorie count."),
                'optionGroups?': type(type({}))
                  .array()
                  .describe('Option/modifier groups for the item.'),
                'identifiers?': type({
                  'merchantItemId?': type('string').describe("The merchant's own item ID."),
                }).describe('Merchant-specific identifiers for the item.'),
                'url?': type('string | null').describe('The canonical URL of the item.'),
                'sourceUrl?': type('string | null').describe(
                  'The URL the item was extracted from.',
                ),
              }),
            )
              .array()
              .describe('The items in the section.'),
          }),
        )
          .array()
          .describe("Menu sections (e.g. 'Appetizers', 'Entrees')."),
        'sourceUrl?': type('string | null').describe('The URL the menu was extracted from.'),
      }),
    )
      .or('null')
      .describe(
        'Menu information extracted from the page if `menu` is in `formats`. Includes the merchant, currency, and a list of sections, where each section carries items with description, images, price, availability, dietary tags, calories, and option groups.',
      ),
    'tools?': type(type(DiscoveredToolSchema).array())
      .or('null')
      .describe(
        "Tool contracts matched to the scraped page's domain. Present only when `domainTools` is `true` on the request. Requires Alexandria access and no zero data retention (403 otherwise); free.",
      ),
  }),
}).configure({ ref: 'ScrapeResponse' })

export type ScrapeResponse = typeof ScrapeResponseSchema.infer

export const FindToolsOptionsSchema = type({
  'query?': type('string').describe(
    'Natural-language description of the data you need. Returns tools that match by meaning.',
  ),
  'urls?': type('string.url[]').describe(
    'Website URLs. Returns tools whose provider matches the domain of a URL.',
  ),
  'providers?': type('string[]').describe('Provider IDs to browse, e.g. `particle`.'),
  'categories?': type('string[]').describe('Category IDs to browse.'),
  'groups?': type('string[]').describe('Group IDs to browse.'),
  'capabilities?': type('string[]').describe('Exact capability IDs to return.'),
  'level?': type("'providers' | 'groups' | 'tools'").describe(
    'The catalogue level to list in `items`.',
  ),
  'expand?': type("'options' | 'response' | 'examples'")
    .array()
    .describe(
      'Contract parts to include on each tool. Use `["options", "response"]` for inputs and output shape, add `examples` for example payloads, or use `[]` for compact results.',
    ),
  'limit?': type('number.integer >= 1').describe('Maximum number of items on the page.'),
  'offset?': type('number.integer >= 0').describe('Number of items to skip, for pagination.'),
})
  .describe(
    'Options for the Find Tools capability (`provider: firecrawl`, `capability: find-tools`) in an `alexandria` call. Find Tools is free and does not execute the tools it returns. All fields are optional. Selectors narrow the results.',
  )
  .configure({ ref: 'FindToolsOptions' })

export type FindToolsOptions = typeof FindToolsOptionsSchema.infer

export const AlexandriaCallSchema = type({
  provider: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The catalogued provider to call, e.g. `fred`.'),
  capability: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
    .describe('The provider-relative capability to invoke, e.g. `series/observations`.'),
  'options?': type(FindToolsOptionsSchema)
    .or(type('unknown').describe('Options for any other capability, as its contract defines them.'))
    .describe(
      'Capability-specific options passed through to the provider tool. For Find Tools (`provider: firecrawl`, `capability: find-tools`), use `FindToolsOptions`.',
    ),
})
  .describe('A single provider tool to execute from the Alexandria catalogue.')
  .configure({ ref: 'AlexandriaCall' })

export type AlexandriaCall = typeof AlexandriaCallSchema.infer

export const FindToolsDataSchema = type({
  level: type("'providers' | 'groups' | 'tools'").describe(
    'The catalogue level of the items on this page.',
  ),
  items: type(
    type({
      id: type('string').describe("The entry's identifier."),
      name: type('string').describe('Human-readable name of the entry.'),
      'next?': AlexandriaCallSchema.describe(
        'An `alexandria` call that returns more detail for this entry.',
      ),
      'execute?': type({ provider: 'string', capability: 'string' }).describe(
        'The `provider` and `capability` to put in an `alexandria` call to execute this tool.',
      ),
      '+': 'delete',
    }),
  )
    .array()
    .describe(
      'Catalogue entries at `level`. At the `tools` level, each item also has the tool fields of `DiscoveredTool` (`provider`, `capability`, `description`, `creditsCost`, `perRecord`), plus `options` and `response` when `expand` asks for them.',
    ),
  total: type('number.integer >= 0').describe('Total number of entries that match the selectors.'),
  'next?': type(AlexandriaCallSchema)
    .or('null')
    .describe(
      'An `alexandria` call for the next page of this listing, or `null` on the last page.',
    ),
})
  .describe(
    'One page of the Alexandria catalogue, returned in `data.alexandria[].data` for a Find Tools call. The call costs 0 credits.',
  )
  .configure({ ref: 'FindToolsData' })

export type FindToolsData = typeof FindToolsDataSchema.infer

export const AlexandriaResultSchema = type(
  type({
    provider: type('string').describe('The provider that was called.'),
    capability: type('string').describe('The capability that was invoked.'),
    creditsCost: type('number.integer >= 0').describe('Credits charged for this call.'),
    data: type(FindToolsDataSchema)
      .or(
        type('unknown').describe(
          'The response of any other capability, as its contract defines it.',
        ),
      )
      .describe(
        "The provider's response payload. For Find Tools (`provider: firecrawl`, `capability: find-tools`), this is a `FindToolsData` page.",
      ),
    'records?': type('number.integer').describe('Number of records returned, when applicable.'),
    'upstreamStatus?': type('number.integer').describe(
      'HTTP status code returned by the upstream provider, when applicable.',
    ),
  }),
)
  .or(
    type({
      'provider?': type('string').describe('The provider that was called.'),
      'capability?': type('string').describe('The capability that was invoked.'),
      'creditsCost?': type('number.integer').describe('Always 0 for a failed call.'),
      error: type({
        code: type('string').describe('Machine-readable error code for this call.'),
        message: type('string').describe('Human-readable error message for this call.'),
        'status?': type('number.integer').describe(
          'HTTP status code returned by the upstream provider, when applicable.',
        ),
      }),
    }),
  )
  .describe(
    'The outcome of one executed Alexandria call, returned in the same order as the request.',
  )
  .configure({ ref: 'AlexandriaResult' })

export type AlexandriaResult = typeof AlexandriaResultSchema.infer

export const AlexandriaScrapeResponseSchema = type({
  success: 'boolean',
  scrape_id: type('string').describe(
    'Identifier for this request. A completed request replays the same response and `scrape_id` when retried with the same `x-request-id`.',
  ),
  data: type({
    alexandria: type(AlexandriaResultSchema)
      .array()
      .describe('Results for each requested Alexandria call, in the same order as the request.'),
    creditsCost: type('number.integer').describe('Sum of `creditsCost` across successful items.'),
  }),
})
  .describe(
    'Response returned when the request executed Alexandria provider tools instead of scraping a URL.',
  )
  .configure({ ref: 'AlexandriaScrapeResponse' })

export type AlexandriaScrapeResponse = typeof AlexandriaScrapeResponseSchema.infer

export const CrawlStatusResponseObjSchema = type({
  'status?': type('string').describe(
    'The current status of the crawl. Can be `scraping`, `completed`, or `failed`.',
  ),
  'total?': type('number.integer').describe(
    'The total number of pages that were attempted to be crawled.',
  ),
  'completed?': type('number.integer').describe(
    'The number of pages that have been successfully crawled.',
  ),
  'creditsUsed?': type('number.integer').describe('The number of credits used for the crawl.'),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the crawl will expire.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the crawl was started.'),
  'completedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the crawl finished. Present only when the crawl is in a terminal state (`completed`, `failed`, or `cancelled`).',
  ),
  'duration?': type('number').describe(
    'Crawl duration in seconds. For terminal crawls, this is the elapsed time from `createdAt` to `completedAt`. For in-progress crawls, it is the elapsed time from `createdAt` to now.',
  ),
  'next?': type('string | null').describe(
    'The URL to retrieve the next 10MB of data. Returned if the crawl is not completed or if the response is larger than 10MB.',
  ),
  'data?': type(
    type({
      'markdown?': 'string',
      'pages?': type(
        type(
          type({
            'pageNumber?': type('number.integer').describe('1-based physical PDF page number.'),
            'markdown?': 'string',
          }),
        ).array(),
      )
        .or('null')
        .describe(
          'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
        ),
      'blocks?': type(
        type(
          type({
            'pageNumber?': type('number.integer').describe('1-based physical PDF page number.'),
            'width?': type('number | null').describe(
              'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
            ),
            'height?': type('number | null').describe(
              'Page render height in px. Null for pages that never rendered.',
            ),
            'status?': type('string').describe('Page-level rollup: ok | partial | failed.'),
            'items?': type(
              type({
                'id?': type('string').describe(
                  'Stable within a response: p<page>.b<index in reading order>.',
                ),
                'type?': type('string').describe(
                  'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                ),
                'label?': type('string | null').describe(
                  'Raw layout-model label, passthrough for forward compatibility.',
                ),
                'bbox?': type(type('number[]').and(type('unknown[] == 4')))
                  .or('null')
                  .describe(
                    '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                  ),
                'content?': type('string').describe(
                  'Markdown fragment this block contributed to the document markdown.',
                ),
                'markdownSpan?': type(type('number.integer[]').and(type('unknown[] == 2')))
                  .or('null')
                  .describe(
                    "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                  ),
                'readingOrder?': 'number.integer',
                'source?': type('string | null').describe(
                  'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                ),
                'confidence?': type({
                  'layout?': type('number | null').describe(
                    'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                  ),
                  'ocr?': type('number | null').describe(
                    'Text confidence when the source path provides one; null otherwise.',
                  ),
                }),
              }),
            ).array(),
          }),
        ).array(),
      )
        .or('null')
        .describe(
          'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
        ),
      'html?': type('string | null').describe(
        'HTML version of the content on page if `includeHtml`  is true',
      ),
      'rawHtml?': type('string | null').describe(
        'Raw HTML content of the page if `includeRawHtml`  is true',
      ),
      'rawBase64?': type('string | null').describe(
        'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
      ),
      'links?': type('string[]').describe('List of links on the page if `includeLinks` is true'),
      'screenshot?': type('string | null').describe(
        'Screenshot of the page if `includeScreenshot` is true',
      ),
      'metadata?': type({
        'title?': type('string | string[]').describe(
          'Title extracted from the page, can be a string or array of strings',
        ),
        'description?': type('string | string[]').describe(
          'Description extracted from the page, can be a string or array of strings',
        ),
        'language?': type('string | string[] | null').describe(
          'Language extracted from the page, can be a string or array of strings',
        ),
        'sourceURL?': type('string.url').describe(
          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
        ),
        'url?': type('string.url').describe(
          'The final URL of the page after all redirects have been followed.',
        ),
        'keywords?': type('string | string[]').describe(
          'Keywords extracted from the page, can be a string or array of strings',
        ),
        'ogLocaleAlternate?': type('string[]').describe('Alternative locales for the page'),
        '<any other metadata> ?': 'string',
        'statusCode?': type('number.integer').describe('The status code of the page'),
        'numPages?': type('number.integer').describe(
          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
        ),
        'totalPages?': type('number.integer').describe(
          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
        ),
        'error?': type('string | null').describe('The error message of the page'),
        'concurrencyLimited?': type('boolean').describe(
          'Whether this scrape was throttled due to team concurrency limits',
        ),
        'concurrencyQueueDurationMs?': type('number').describe(
          'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
        ),
      }),
    }),
  )
    .array()
    .describe('The data of the crawl.'),
}).configure({ ref: 'CrawlStatusResponseObj' })

export type CrawlStatusResponseObj = typeof CrawlStatusResponseObjSchema.infer

export const CrawlErrorsResponseObjSchema = type({
  'errors?': type(
    type({
      'id?': 'string',
      'timestamp?': type('string | null').describe('ISO timestamp of failure'),
      'url?': type('string').describe('Scraped URL'),
      'error?': type('string').describe('Error message'),
    }),
  )
    .array()
    .describe('Errored scrape jobs and error details'),
  'robotsBlocked?': type('string[]').describe(
    'List of URLs that were attempted in scraping but were blocked by robots.txt',
  ),
}).configure({ ref: 'CrawlErrorsResponseObj' })

export type CrawlErrorsResponseObj = typeof CrawlErrorsResponseObjSchema.infer

export const BatchScrapeStatusResponseObjSchema = type({
  'status?': type('string').describe(
    'The current status of the batch scrape. Can be `scraping`, `completed`, or `failed`.',
  ),
  'total?': type('number.integer').describe(
    'The total number of pages that were attempted to be scraped.',
  ),
  'completed?': type('number.integer').describe(
    'The number of pages that have been successfully scraped.',
  ),
  'creditsUsed?': type('number.integer').describe(
    'The number of credits used for the batch scrape.',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch scrape will expire.'),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the batch scrape was started.'),
  'completedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the batch scrape finished. Present only when the batch scrape is in a terminal state (`completed`, `failed`, or `cancelled`).',
  ),
  'duration?': type('number').describe(
    'Batch scrape duration in seconds. For terminal batch scrapes, this is the elapsed time from `createdAt` to `completedAt`. For in-progress batch scrapes, it is the elapsed time from `createdAt` to now.',
  ),
  'next?': type('string | null').describe(
    'The URL to retrieve the next 10MB of data. Returned if the batch scrape is not completed or if the response is larger than 10MB.',
  ),
  'data?': type(
    type({
      'markdown?': 'string',
      'pages?': type(
        type(
          type({
            'pageNumber?': type('number.integer').describe('1-based physical PDF page number.'),
            'markdown?': 'string',
          }),
        ).array(),
      )
        .or('null')
        .describe(
          'Physical per-page markdown for PDFs. Present only when the request set the `pages` PDF parser option.',
        ),
      'blocks?': type(
        type(
          type({
            'pageNumber?': type('number.integer').describe('1-based physical PDF page number.'),
            'width?': type('number | null').describe(
              'Page render width in px — the anchor for denormalizing bbox coordinates. Null for pages that never rendered.',
            ),
            'height?': type('number | null').describe(
              'Page render height in px. Null for pages that never rendered.',
            ),
            'status?': type('string').describe('Page-level rollup: ok | partial | failed.'),
            'items?': type(
              type({
                'id?': type('string').describe(
                  'Stable within a response: p<page>.b<index in reading order>.',
                ),
                'type?': type('string').describe(
                  'Block type: title, section_header, text, table, formula, figure, caption, page_number, page_header, page_footer. New types may appear over time.',
                ),
                'label?': type('string | null').describe(
                  'Raw layout-model label, passthrough for forward compatibility.',
                ),
                'bbox?': type(type('number[]').and(type('unknown[] == 4')))
                  .or('null')
                  .describe(
                    '[x0, y0, x1, y1] normalized 0-1 relative to the page width/height. Multiply by the page width/height to get pixel coordinates. Null when the page has no known dimensions.',
                  ),
                'content?': type('string').describe(
                  'Markdown fragment this block contributed to the document markdown.',
                ),
                'markdownSpan?': type(type('number.integer[]').and(type('unknown[] == 2')))
                  .or('null')
                  .describe(
                    "[start, end) character offsets into the document markdown covering this block's fragment. Null when a post-processing transform rewrote the fragment.",
                  ),
                'readingOrder?': 'number.integer',
                'source?': type('string | null').describe(
                  'Pipeline path that produced the block (for example native_text, layout_ocr, tsr, formula_model, full_page).',
                ),
                'confidence?': type({
                  'layout?': type('number | null').describe(
                    'Layout-model detection score (0-1). Null when the page bypassed layout analysis.',
                  ),
                  'ocr?': type('number | null').describe(
                    'Text confidence when the source path provides one; null otherwise.',
                  ),
                }),
              }),
            ).array(),
          }),
        ).array(),
      )
        .or('null')
        .describe(
          'Per-page typed layout blocks for PDFs. Present only when the request set the `blocks` PDF parser option.',
        ),
      'html?': type('string | null').describe(
        'HTML version of the content on page if `includeHtml`  is true',
      ),
      'rawHtml?': type('string | null').describe(
        'Raw HTML content of the page if `includeRawHtml`  is true',
      ),
      'rawBase64?': type('string | null').describe(
        'The Base64-encoded original HTTP response body if `rawBase64` is in `formats`. A bare Base64 string, not a data URI. The MIME type is in `metadata.contentType`.',
      ),
      'links?': type('string[]').describe('List of links on the page if `includeLinks` is true'),
      'screenshot?': type('string | null').describe(
        'Screenshot of the page if `includeScreenshot` is true',
      ),
      'metadata?': type({
        'title?': type('string | string[]').describe(
          'Title extracted from the page, can be a string or array of strings',
        ),
        'description?': type('string | string[]').describe(
          'Description extracted from the page, can be a string or array of strings',
        ),
        'language?': type('string | string[] | null').describe(
          'Language extracted from the page, can be a string or array of strings',
        ),
        'sourceURL?': type('string.url').describe(
          "The original URL that was requested. May differ from the page's final URL if redirects occurred.",
        ),
        'url?': type('string.url').describe(
          'The final URL of the page after all redirects have been followed.',
        ),
        'keywords?': type('string | string[]').describe(
          'Keywords extracted from the page, can be a string or array of strings',
        ),
        'ogLocaleAlternate?': type('string[]').describe('Alternative locales for the page'),
        '<any other metadata> ?': 'string',
        'statusCode?': type('number.integer').describe('The status code of the page'),
        'numPages?': type('number.integer').describe(
          'For PDF inputs, the number of pages parsed (capped by the parsers maxPages option).',
        ),
        'totalPages?': type('number.integer').describe(
          "For PDF inputs, the document's true page count before any maxPages capping. Omitted when it cannot be determined; a totalPages greater than numPages indicates the result was truncated.",
        ),
        'error?': type('string | null').describe('The error message of the page'),
        'concurrencyLimited?': type('boolean').describe(
          'Whether this scrape was throttled due to team concurrency limits',
        ),
        'concurrencyQueueDurationMs?': type('number').describe(
          'Time in milliseconds the request waited in the concurrency queue. Only present when concurrencyLimited is true.',
        ),
      }),
    }),
  )
    .array()
    .describe('The data of the batch scrape.'),
}).configure({ ref: 'BatchScrapeStatusResponseObj' })

export type BatchScrapeStatusResponseObj = typeof BatchScrapeStatusResponseObjSchema.infer

export const CrawlResponseSchema = type({
  'success?': 'boolean',
  'id?': 'string',
  'url?': 'string.url',
}).configure({ ref: 'CrawlResponse' })

export type CrawlResponse = typeof CrawlResponseSchema.infer

export const BatchScrapeResponseObjSchema = type({
  'success?': 'boolean',
  'id?': 'string',
  'url?': 'string.url',
  'invalidURLs?': type('string[] | null').describe(
    'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
  ),
}).configure({ ref: 'BatchScrapeResponseObj' })

export type BatchScrapeResponseObj = typeof BatchScrapeResponseObjSchema.infer

export const MapResponseSchema = type({
  'success?': 'boolean',
  'links?': type(
    type({
      url: 'string.url',
      'title?': type('string').describe('The title of the page, if available.'),
      'description?': type('string').describe('A description of the page, if available.'),
    }),
  ).array(),
}).configure({ ref: 'MapResponse' })

export type MapResponse = typeof MapResponseSchema.infer

export const ExtractResponseSchema = type({
  'success?': 'boolean',
  'id?': 'string',
  'invalidURLs?': type('string[] | null').describe(
    'If ignoreInvalidURLs is true, this is an array containing the invalid URLs that were specified in the request. If there were no invalid URLs, this will be an empty array. If ignoreInvalidURLs is false, this field will be undefined.',
  ),
}).configure({ ref: 'ExtractResponse' })

export type ExtractResponse = typeof ExtractResponseSchema.infer

export const ExtractStatusResponseSchema = type({
  'success?': 'boolean',
  'data?': type({}),
  'status?': type("'completed' | 'processing' | 'failed' | 'cancelled'").describe(
    'The current status of the extract job',
  ),
  'expiresAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'tokensUsed?': type('number.integer').describe(
    'The number of tokens used by the extract job. Only available if the job is completed.',
  ),
}).configure({ ref: 'ExtractStatusResponse' })

export type ExtractStatusResponse = typeof ExtractStatusResponseSchema.infer

export const SearchFeedbackRequestSchema = type({
  rating: "'good' | 'partial' | 'bad'",
  'valuableSources?': type(
    type(
      type({
        url: 'string.url',
        'reason?': type('string').narrow(
          (data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'),
        ),
      }),
    ).array(),
  ).and(type('unknown[] <= 50')),
  'missingContent?': type(
    type(
      type({
        topic: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters')),
        'description?': type('string').narrow(
          (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
        ),
      }),
    ).array(),
  ).and(type('unknown[] <= 20')),
  'querySuggestions?': type('string').narrow(
    (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
  ),
  'origin?': 'string',
  'integration?': 'string | null',
})
  .describe(
    "For 'good', include valuableSources. For 'partial', include valuableSources or missingContent. For 'bad', include missingContent or querySuggestions.",
  )
  .configure({ ref: 'SearchFeedbackRequest' })

export type SearchFeedbackRequest = typeof SearchFeedbackRequestSchema.infer

export const SupportAskRequestSchema = type({
  question: type('string').describe('Question or issue for the support agent to diagnose.'),
  'rationale?': type('string').describe(
    'Optional context about what the end user is trying to accomplish.',
  ),
  '+': 'delete',
}).configure({ ref: 'SupportAskRequest' })

export type SupportAskRequest = typeof SupportAskRequestSchema.infer

export const SupportAskResponseSchema = type({
  'answer?': type('string').describe('Diagnosis and recommended fix.'),
  'confidence?': "'high' | 'medium' | 'low'",
  'fixParameters?': type('unknown | null').describe(
    'Machine-readable API parameters that may fix the issue.',
  ),
  'validation?': type('unknown | null').describe(
    'Validation result when the support agent tested or attempted a fix.',
  ),
  'feedback?': type('unknown | null').describe(
    'Present when the support agent is blocked or needs more information.',
  ),
  'durationMs?': type('number.integer').describe(
    'Total support-agent execution time in milliseconds.',
  ),
}).configure({ ref: 'SupportAskResponse' })

export type SupportAskResponse = typeof SupportAskResponseSchema.infer

export const SupportProxyErrorResponseSchema = type({
  'error?': type('string').describe('Support proxy or upstream error code.'),
}).configure({ ref: 'SupportProxyErrorResponse' })

export type SupportProxyErrorResponse = typeof SupportProxyErrorResponseSchema.infer

export const ResearchIdMapSchema = type({ '[string]': 'string[]' })
  .describe('Source identifiers grouped by namespace.')
  .configure({ ref: 'ResearchIdMap' })

export type ResearchIdMap = typeof ResearchIdMapSchema.infer

export const ResearchPaperSignalsSchema = type({
  structural: type('number').describe('Raw structural graph signal.'),
  semantic: type('number').describe('Semantic score from the intent search.'),
  articleRank: type('number').describe('Structural expansion article-rank score.'),
  seedOverlap: type('number.integer >= 0').describe(
    'Number of distinct seeds connected to this candidate.',
  ),
}).configure({ ref: 'ResearchPaperSignals' })

export type ResearchPaperSignals = typeof ResearchPaperSignalsSchema.infer

export const ResearchPaperResultSchema = type({
  paperId: type('string').describe(
    'Canonical paper id, or web:<url> for SERP-discovered display results.',
  ),
  primaryId: type('string').describe(
    'Preferred cite/fetch id such as arxiv:<id>, pmid:<id>, pmcid:<id>, or doi:<id>.',
  ),
  'ids?': ResearchIdMapSchema,
  title: 'string',
  abstract: 'string',
  score: 'number',
  'signals?': ResearchPaperSignalsSchema,
}).configure({ ref: 'ResearchPaperResult' })

export type ResearchPaperResult = typeof ResearchPaperResultSchema.infer

export const ResearchPaperMetadataSchema = type({
  paperId: type('string').describe('Canonical paper id.'),
  'ids?': ResearchIdMapSchema,
  title: 'string',
  abstract: 'string',
  'authors?': type('string').describe('Comma-joined author names.'),
  'categories?': type('string[]').describe('Paper categories.'),
  'createdDate?': type('string').describe('Original creation date string.'),
  'updateDate?': type('string').describe('Last-updated date string.'),
}).configure({ ref: 'ResearchPaperMetadata' })

export type ResearchPaperMetadata = typeof ResearchPaperMetadataSchema.infer

export const ResearchPassageSchema = type({
  text: type('string').describe('In-body passage text. May include markdown tables.'),
  score: type('number').describe('Dense similarity score for the passage.'),
}).configure({ ref: 'ResearchPassage' })

export type ResearchPassage = typeof ResearchPassageSchema.infer

export const ResearchSearchPapersResponseSchema = type({
  success: 'boolean',
  results: type(ResearchPaperResultSchema).array(),
}).configure({ ref: 'ResearchSearchPapersResponse' })

export type ResearchSearchPapersResponse = typeof ResearchSearchPapersResponseSchema.infer

export const ResearchPaperMetadataResponseSchema = type({
  success: 'boolean',
  paper: ResearchPaperMetadataSchema,
}).configure({ ref: 'ResearchPaperMetadataResponse' })

export type ResearchPaperMetadataResponse = typeof ResearchPaperMetadataResponseSchema.infer

export const ResearchReadPaperResponseSchema = type({
  success: 'boolean',
  paper: ResearchPaperMetadataSchema,
  paperId: 'string',
  query: 'string',
  passages: type(ResearchPassageSchema).array(),
}).configure({ ref: 'ResearchReadPaperResponse' })

export type ResearchReadPaperResponse = typeof ResearchReadPaperResponseSchema.infer

export const ResearchSimilarPapersResponseSchema = type({
  success: 'boolean',
  results: type(ResearchPaperResultSchema).array(),
  poolSize: 'number.integer >= 0',
  truncated: 'boolean',
  'note?': 'string | null',
}).configure({ ref: 'ResearchSimilarPapersResponse' })

export type ResearchSimilarPapersResponse = typeof ResearchSimilarPapersResponseSchema.infer

export const DeveloperSearchResultSchema = type({
  'id?': type('string').describe(
    'Stable result id, such as `issue:owner/repo#123`. The prefix is the result kind.',
  ),
  'url?': 'string.url',
  'title?': type('string').describe(
    'Frequently absent on `doc` results, where the source page carries no usable title. Fall back to `url`.',
  ),
  'passages?': type(
    type({
      'text?': 'string',
      'citation_url?': type('string.url').describe('URL to cite for this passage.'),
      'truncated?': type('boolean').describe(
        'Present and true when `text` omits bytes from the full passage.',
      ),
      'served_span?': type({ start: 'number.integer >= 0', end: 'number.integer >= 0' }).describe(
        'Byte offsets of `text` within the full passage when it is one contiguous span. Absent for table context assembled from separate rows.',
      ),
      'full_tokens_est?': type('number.integer >= 0').describe(
        'Approximate token count of the full passage.',
      ),
    }),
  )
    .array()
    .describe('Matched passages in markdown, so tables and code blocks survive.'),
  'license?': type('string').describe(
    'SPDX license id, verbatim, including `NOASSERTION`. Absent when the license is not known.',
  ),
}).configure({ ref: 'DeveloperSearchResult' })

export type DeveloperSearchResult = typeof DeveloperSearchResultSchema.infer

export const DeveloperSearchResponseSchema = type({
  'success?': 'boolean',
  'results?': type(DeveloperSearchResultSchema).array(),
  'coverage?': type({
    'doc?': "'ok' | 'degraded' | 'unavailable' | 'skipped'",
    'issue?': "'ok' | 'degraded' | 'unavailable' | 'skipped'",
    'pull_request?': "'ok' | 'degraded' | 'unavailable' | 'skipped'",
    'readme?': "'ok' | 'degraded' | 'unavailable' | 'skipped'",
  }).describe(
    'Outcome for each result type. Check this when an expected result type is missing: `skipped` means your `types` value did not ask for that type, while `degraded` or `unavailable` means the gap came from the index or from a filter, not from the query. A repository filter is one such cause — see [how the repository filters scope a search](/api-reference/endpoint/developer-search#how-the-repository-filters-scope-a-search).',
  ),
  'reranked?': type('boolean').describe(
    'Whether the ranked list went through the reranking stage.',
  ),
  'repos?': type(
    type({
      'repo?': 'string',
      'indexed?': 'boolean',
      'types?': type({
        'issue?': 'boolean',
        'pullRequest?': 'boolean',
        'readme?': 'boolean',
      }).describe(
        'Which result types are indexed for this repository: `issue`, `pullRequest`, and `readme`.',
      ),
    }),
  )
    .array()
    .describe(
      'Present only when `repos` was sent. Echoes each slug with whether it is indexed, plus a per-type breakdown under `types`.',
    ),
  'sources?': type(type({ 'source?': 'string', 'indexed?': 'boolean' }))
    .array()
    .describe(
      'Present only when `sources` was sent. Reports each id exactly as requested along with whether it is indexed. `indexed: true` means the source has a published generation, so documentation evidence from it may appear; `indexed: false` means nothing from that id can match, which distinguishes an id that is not in the index from a query that simply found nothing.',
    ),
}).configure({ ref: 'DeveloperSearchResponse' })

export type DeveloperSearchResponse = typeof DeveloperSearchResponseSchema.infer

export const GovSearchResponseSchema = type({
  'success?': 'boolean',
  'data?': type({
    'web?': type(
      type({
        'url?': 'string.url',
        'title?': 'string',
        'description?': type('string').describe('Matched snippet from the source document.'),
        'position?': type('number.integer').describe('1-based rank in the result list.'),
      }),
    ).array(),
  }),
}).configure({ ref: 'GovSearchResponse' })

export type GovSearchResponse = typeof GovSearchResponseSchema.infer

export const EndpointFeedbackRequestSchema = type(SearchFeedbackRequestSchema)
  .and(
    type({
      endpoint: "'search' | 'scrape' | 'parse' | 'map'",
      jobId: 'string.uuid',
      'issues?': type(
        type(
          type('string')
            .and(/^[a-z0-9][a-z0-9_-]*$/)
            .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
        ).array(),
      ).and(type('unknown[] <= 20')),
      'tags?': type(
        type(
          type('string')
            .and(/^[a-z0-9][a-z0-9_-]*$/)
            .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters')),
        ).array(),
      ).and(type('unknown[] <= 20')),
      'note?': type('string').narrow(
        (data, ctx) => [...data].length <= 4000 || ctx.mustBe('at most 4000 characters'),
      ),
      'url?': 'string.url',
      'pageNumbers?': type('number.integer >= 1[]').and(type('unknown[] <= 100')),
      'metadata?': type('unknown').describe(
        'Small endpoint-specific metadata object. Must be 8KB or smaller; do not include full endpoint results.',
      ),
      'missingContent?': type(
        type(
          type({
            topic: type('string')
              .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
              .narrow(
                (data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'),
              ),
            'description?': type('string').narrow(
              (data, ctx) => [...data].length <= 2000 || ctx.mustBe('at most 2000 characters'),
            ),
          }),
        ).array(),
      ).and(type('unknown[] <= 50')),
    }).describe(
      'Submit feedback for a v2 job. Include at least one substantive signal such as issues, note, valuableSources, missingContent, querySuggestions, url, or pageNumbers.',
    ),
  )
  .configure({ ref: 'EndpointFeedbackRequest' })

export type EndpointFeedbackRequest = typeof EndpointFeedbackRequestSchema.infer

export const FeedbackResponseSchema = type({
  success: 'boolean',
  feedbackId: 'string.uuid',
  creditsRefunded: 'number',
  'alreadySubmitted?': 'boolean',
  'dailyCapReached?': 'boolean',
  'creditsRefundedToday?': 'number',
  'dailyRefundCap?': 'number',
  'warning?': 'string',
}).configure({ ref: 'FeedbackResponse' })

export type FeedbackResponse = typeof FeedbackResponseSchema.infer

export const FeedbackErrorResponseSchema = type({
  success: 'boolean',
  error: 'string',
  'feedbackErrorCode?': 'string',
  'details?': type(type({})).array(),
}).configure({ ref: 'FeedbackErrorResponse' })

export type FeedbackErrorResponse = typeof FeedbackErrorResponseSchema.infer

export const AgentPendingApprovalSchema = type({
  'id?': type('string').describe('Send this as `approvalId`.'),
  'kind?': type("'calls' | 'terms'").describe(
    '`calls`: paid provider calls held back by `requireApproval`. `terms`: providers whose data terms need accepting (`onTermsRequired: "ask"`). Absent on items written before terms offers existed, which are `calls`.',
  ),
  'reason?': type('string').describe('Why the agent wants to make these calls.'),
  'calls?': type(
    type({
      'id?': type('string').describe(
        'Pass in `exchange.approve.callIds` to approve only some calls.',
      ),
      'provider?': 'string',
      'capability?': 'string',
      'input?': type({}).describe('The options the call would run with.'),
      'more?': type(type({})).array().describe('Further inputs the same call would run with.'),
      'creditsEstimate?': type('number | null').describe(
        'Estimated credits, or null when unknown.',
      ),
    }),
  )
    .array()
    .describe('The paid calls waiting for approval. Empty on a `terms` approval.'),
  'terms?': type(
    type({
      'provider?': 'string',
      'name?': 'string',
      'capability?': 'string',
      'adds?': type('string').describe('What the provider would add.'),
      'version?': type('string').describe('The terms version.'),
      'digest?': type('string | null').describe(
        'Null when the catalog published no digest; `terms/show` returns it.',
      ),
      'url?': type('string').describe('Where a person accepts the terms in the dashboard.'),
    }),
  )
    .array()
    .describe('On a `terms` approval, the providers whose terms need accepting.'),
  'resolution?': type(
    type({
      'approved?': 'boolean',
      'callIds?': 'string[]',
      'always?': 'boolean',
      'byRunId?': 'string',
    }),
  )
    .or('null')
    .describe('Null until a later turn answers the approval.'),
})
  .describe(
    'What the turn stopped to ask. Answer it on the next turn of the thread with `exchange.approve` or `exchange.decline`.',
  )
  .configure({ ref: 'AgentPendingApproval' })

export type AgentPendingApproval = typeof AgentPendingApprovalSchema.infer

export const AgentExchangeSummarySchema = type({
  'enabled?': 'boolean',
  'toolkits?': type('string[]').describe(
    'Pinned providers. Empty or absent means every provider the team can use.',
  ),
  'requireApproval?': 'boolean',
  'onTermsRequired?': "'skip' | 'ask'",
  'paidCalls?': type('number.integer').describe('Paid provider calls the run made.'),
  'creditsUsed?': type('number | null').describe(
    'Credits the provider calls used, or null when unknown.',
  ),
  'skippedProviders?': type(
    type({
      'provider?': 'string',
      'name?': 'string',
      'capability?': 'string',
      'adds?': type('string').describe('What the provider would have added.'),
      'reason?': "'terms_required'",
      'version?': type('string').describe('The terms version.'),
      'termsUrl?': type('string').describe('Where a person accepts the terms in the dashboard.'),
    }),
  )
    .array()
    .describe(
      'Providers that would have helped but need data terms your team has not accepted. Any `onTermsRequired` mode.',
    ),
  'requiresAction?': type({
    'type?': "'accept_terms'",
    'approvalId?': type('string').describe(
      'The `terms` `pendingApproval` to answer once the terms are accepted.',
    ),
    'providers?': type(
      type({
        'provider?': 'string',
        'name?': 'string',
        'capability?': 'string',
        'adds?': 'string',
        'version?': 'string',
        'digest?': type('string | null').describe(
          'Null when the catalog published no digest; `terms/show` returns it.',
        ),
        'url?': 'string',
        'show?': type({}).describe(
          'The `terms/show` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
        ),
        'accept?': type({}).describe(
          'The `terms/accept` call, as `{ provider, capability, options }` for `/v2/scrape` `alexandria`.',
        ),
      }),
    ).array(),
  }).describe(
    '`onTermsRequired: "ask"` only, when a terms offer ended the turn: the calls to view and accept each provider\'s terms. Nothing here runs for you, and `terms/accept` must only be called after your user explicitly agrees.',
  ),
})
  .describe(
    'What the run did with Alexandria. `toolkits` and `requireApproval` are what the run resolved to after thread inheritance.',
  )
  .configure({ ref: 'AgentExchangeSummary' })

export type AgentExchangeSummary = typeof AgentExchangeSummarySchema.infer

export const MonitorIdParamsSchema = resolver(type('string.uuid'))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer' }
