import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AuditMetadataSchema,
  AgentTraceEventSchema,
  ThreatProtectionOverrideSchema,
  AgentPendingApprovalSchema,
  AgentExchangeSummarySchema,
} from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent',
    describeRoute({
      summary: 'List agent runs',
      operationId: 'listAgents',
      tags: ['Agent'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'List of agent runs, most recent first',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                              description:
                                "Short hint describing the run's target (first URL or prompt)",
                            }),
                          ),
                          origin: Schema.optionalKey(
                            Schema.String.annotate({
                              description: 'Origin of the run (e.g. "api")',
                            }),
                          ),
                          integration: Schema.optionalKey(
                            Schema.String.annotate({
                              description:
                                'Integration identifier, if the run was started with one',
                            }),
                          ),
                          settings: Schema.optionalKey(
                            Schema.Struct({
                              hidden: Schema.optionalKey(Schema.Boolean),
                              starred: Schema.optionalKey(Schema.Boolean),
                              label: Schema.optionalKey(Schema.String),
                            }),
                          ),
                          status: Schema.optionalKey(
                            Schema.Literals(['processing', 'completed', 'failed']),
                          ),
                          options: Schema.optionalKey(
                            Schema.Struct({
                              urls: Schema.optionalKey(
                                Schema.Array(
                                  Schema.String.check(
                                    Schema.makeFilter((input) => URL.canParse(input)),
                                  ),
                                ),
                              ),
                              prompt: Schema.optionalKey(Schema.String),
                              schema: Schema.optionalKey(Schema.Struct({})),
                              model: Schema.optionalKey(
                                Schema.Literals([
                                  'spark-2',
                                  'spark-1-pro',
                                  'spark-1-mini',
                                ]).annotate({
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
                        description:
                          'Absolute URL of the next page. Only present when more pages exist.',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — the before timestamp is invalid.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Invalid before timestamp.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent',
    describeRoute({
      summary: 'Start an agent task for agentic data extraction',
      operationId: 'startAgent',
      tags: ['Agent'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Agent task started successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request — the request body failed validation (for example an invalid JSON schema).',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Invalid JSON schema: ...'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Payment required to access this resource.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '403': {
          description:
            "Forbidden — a provided URL is blocked by the team's threat protection policy.",
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: [
                          "This URL (https://example.com) is blocked by your organization's threat protection policy (rule: blocklist). If you believe this is a mistake, contact your organization administrator to adjust the policy (e.g. whitelist the domain).",
                        ],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Rate limit exceeded.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: 'Internal server error — the agent service could not be reached.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Failed to passthrough agent request.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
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
              enabled: Schema.Boolean.pipe(
                Schema.withDecodingDefault(Effect.succeed(true)),
              ).annotate({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId',
    describeRoute({
      summary: 'Get the status of an agent job',
      operationId: 'getAgentStatus',
      tags: ['Agent'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    success: Schema.optionalKey(Schema.Boolean),
                    status: Schema.optionalKey(
                      Schema.Literals(['processing', 'completed', 'failed']),
                    ),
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
                      ).annotate({
                        description: 'Follow-ups the agent offers for the next turn of the thread.',
                      }),
                    ),
                    pendingApproval: Schema.optionalKey(AgentPendingApprovalSchema),
                    exchange: Schema.optionalKey(AgentExchangeSummarySchema),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — the job ID is not a valid UUID.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Invalid job ID format. Job ID must be a valid UUID.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Agent job not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Agent job not found'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent/:jobId',
    describeRoute({
      summary: 'Cancel an agent job',
      operationId: 'cancelAgent',
      tags: ['Agent'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Agent job cancelled successfully',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({ success: Schema.optionalKey(Schema.Boolean) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — the job ID is not a valid UUID.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Invalid job ID format. Job ID must be a valid UUID.'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Agent job not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Agent job not found'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '409': {
          description:
            'Conflict — the agent job has already finished or has already been cancelled.',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Agent already finished'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId/trace',
    describeRoute({
      summary: 'Get the execution trace of an agent job',
      operationId: 'getAgentTrace',
      tags: ['Agent'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
                        description:
                          'Credits consumed so far, capped at maxCredits if one was set.',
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
                        description:
                          'Currently active browser sessions (only present when liveView=true).',
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request — the job ID is not a valid UUID, or the job did not run on spark-2 (traces are only available for spark-2 agent jobs).',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Trace is only available for Spark 2 extracts'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Agent job not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Agent job not found'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ liveView: Schema.optionalKey(Schema.Literals(['true', 'false'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId/snapshots/:snapshotId',
    describeRoute({
      summary: 'Get an output snapshot of an agent job',
      operationId: 'getAgentSnapshot',
      tags: ['Agent'],
      security: [{ bearerAuth: [] }],
      responses: {
        '200': {
          description: 'Successful response',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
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
              ),
            },
          },
        },
        '400': {
          description:
            'Bad request — the job ID or snapshot ID is not a valid UUID, or the job did not run on spark-2 (snapshots are only available for spark-2 agent jobs).',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({
                        jsonSchemaExamples: ['Snapshots are only available for Spark 2 extracts'],
                      }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Agent job not found',
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    error: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['Agent job not found'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          jobId: Schema.String.check(Schema.isUUID()),
          snapshotId: Schema.String.check(Schema.isUUID()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
