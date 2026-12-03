import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AuditMetadataSchema,
  AgentTraceEventSchema,
  ThreatProtectionOverrideSchema,
  AgentPendingApprovalSchema,
  AgentExchangeSummarySchema,
} from '../components'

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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    agents: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String({ format: 'uuid' })),
                          createdAt: Type.Optional(Type.String({ format: 'date-time' })),
                          targetHint: Type.Optional(
                            Type.String({
                              description:
                                "Short hint describing the run's target (first URL or prompt)",
                            }),
                          ),
                          origin: Type.Optional(
                            Type.String({ description: 'Origin of the run (e.g. "api")' }),
                          ),
                          integration: Type.Optional(
                            Type.String({
                              description:
                                'Integration identifier, if the run was started with one',
                            }),
                          ),
                          settings: Type.Optional(
                            Type.Object({
                              hidden: Type.Optional(Type.Boolean()),
                              starred: Type.Optional(Type.Boolean()),
                              label: Type.Optional(Type.String()),
                            }),
                          ),
                          status: Type.Optional(
                            Type.Union([
                              Type.Literal('processing'),
                              Type.Literal('completed'),
                              Type.Literal('failed'),
                            ]),
                          ),
                          options: Type.Optional(
                            Type.Object(
                              {
                                urls: Type.Optional(Type.Array(Type.String({ format: 'uri' }))),
                                prompt: Type.Optional(Type.String()),
                                schema: Type.Optional(Type.Object({})),
                                model: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('spark-2'),
                                      Type.Literal('spark-1-pro'),
                                      Type.Literal('spark-1-mini'),
                                    ],
                                    {
                                      description:
                                        'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
                                    },
                                  ),
                                ),
                                effort: Type.Optional(
                                  Type.Union(
                                    [
                                      Type.Literal('low'),
                                      Type.Literal('medium'),
                                      Type.Literal('high'),
                                    ],
                                    {
                                      description:
                                        'Reasoning budget used for the agent run (only present for runs that set effort)',
                                    },
                                  ),
                                ),
                              },
                              { description: 'Options the run was started with' },
                            ),
                          ),
                        }),
                      ),
                    ),
                    next: Type.Optional(
                      Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['Invalid before timestamp.'] })),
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
      toStandardSchemaV1(
        Type.Object({
          before: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    id: Type.Optional(Type.String({ format: 'uuid' })),
                    threadId: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description:
                          'The thread this run belongs to. Pass it as `threadId` to continue the thread.',
                      }),
                    ),
                    threadTurn: Type.Optional(
                      Type.Integer({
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['Invalid JSON schema: ...'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Payment required to access this resource.'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
                        examples: [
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['Rate limit exceeded.'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Failed to passthrough agent request.'] }),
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
      toStandardSchemaV1(
        Type.Object({
          urls: Type.Optional(
            Type.Array(Type.String({ format: 'uri' }), {
              description: 'Optional list of URLs to constrain the agent to',
            }),
          ),
          prompt: Type.String({
            maxLength: 10000,
            description: 'The prompt describing what data to extract',
          }),
          schema: Type.Optional(
            Type.Object(
              {},
              { description: 'Optional JSON schema to structure the extracted data' },
            ),
          ),
          maxCredits: Type.Optional(
            Type.Number({
              description:
                'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
            }),
          ),
          strictConstrainToURLs: Type.Optional(
            Type.Boolean({
              description: 'If true, agent will only visit URLs provided in the urls array',
            }),
          ),
          model: Type.Optional(
            Type.Union(
              [Type.Literal('spark-2'), Type.Literal('spark-1-mini'), Type.Literal('spark-1-pro')],
              {
                description:
                  'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
                default: 'spark-2',
              },
            ),
          ),
          effort: Type.Optional(
            Type.Union([Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')], {
              description:
                'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
            }),
          ),
          webhook: Type.Optional(
            Type.Object(
              {
                url: Type.String({
                  format: 'uri',
                  description: 'The URL to send webhook events to.',
                }),
                headers: Type.Optional(
                  Type.Record(Type.String(), Type.String(), {
                    description: 'Headers to send to the webhook URL.',
                  }),
                ),
                metadata: Type.Optional(
                  Type.Record(Type.String(), Type.String(), {
                    description:
                      'Custom metadata that will be included in all webhook payloads for this agent job.',
                  }),
                ),
                events: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('started'),
                      Type.Literal('action'),
                      Type.Literal('completed'),
                      Type.Literal('failed'),
                      Type.Literal('cancelled'),
                    ]),
                    {
                      description: 'The events to send to the webhook URL. Defaults to all events.',
                      default: ['started', 'action', 'completed', 'failed', 'cancelled'],
                    },
                  ),
                ),
              },
              {
                description:
                  'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
              },
            ),
          ),
          auditMetadata: Type.Optional(AuditMetadataSchema),
          threatProtection: Type.Optional(ThreatProtectionOverrideSchema),
          threadId: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
            }),
          ),
          mode: Type.Optional(
            Type.Union([Type.Literal('extract'), Type.Literal('chat')], {
              description:
                "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
              default: 'extract',
            }),
          ),
          exchange: Type.Optional(
            Type.Object(
              {
                enabled: Type.Optional(
                  Type.Boolean({
                    description:
                      'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
                    default: true,
                  }),
                ),
                toolkits: Type.Optional(
                  Type.Array(Type.String(), {
                    maxItems: 5,
                    description:
                      'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
                  }),
                ),
                maxCalls: Type.Optional(
                  Type.Integer({
                    minimum: 1,
                    maximum: 30,
                    description: 'Most provider calls the agent may make in this turn.',
                    default: 16,
                  }),
                ),
                requireApproval: Type.Optional(
                  Type.Boolean({
                    description:
                      'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
                    default: false,
                  }),
                ),
                approve: Type.Optional(
                  Type.Object(
                    {
                      approvalId: Type.String({
                        format: 'uuid',
                        description: 'The `pendingApproval.id` to answer.',
                      }),
                      callIds: Type.Optional(
                        Type.Array(Type.String(), {
                          description:
                            'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
                        }),
                      ),
                      always: Type.Optional(
                        Type.Boolean({
                          description:
                            'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
                          default: false,
                        }),
                      ),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
                    },
                  ),
                ),
                decline: Type.Optional(
                  Type.Object(
                    {
                      approvalId: Type.String({
                        format: 'uuid',
                        description: 'The `pendingApproval.id` to answer.',
                      }),
                    },
                    {
                      additionalProperties: false,
                      description:
                        'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
                    },
                  ),
                ),
                onTermsRequired: Type.Optional(
                  Type.Union([Type.Literal('skip'), Type.Literal('ask')], {
                    description:
                      "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
                    default: 'skip',
                  }),
                ),
              },
              {
                additionalProperties: false,
                description:
                  "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
              },
            ),
          ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    status: Type.Optional(
                      Type.Union([
                        Type.Literal('processing'),
                        Type.Literal('completed'),
                        Type.Literal('failed'),
                      ]),
                    ),
                    data: Type.Optional(
                      Type.Object(
                        {},
                        {
                          description:
                            'The extracted data (only present when status is completed). Never set on a failed run, including one that stopped at its credit limit.',
                        },
                      ),
                    ),
                    partial: Type.Optional(
                      Type.Any({
                        description:
                          'Best-effort JSON recovered from an incomplete run. Only present on some failed runs, such as one that reached `maxCredits`; never present while the run is processing. It may be missing rows or fields, so do not treat it as a completed result.',
                      }),
                    ),
                    partialSchemaValid: Type.Optional(
                      Type.Boolean({
                        description:
                          "Whether `partial` validates against the request's JSON schema. Only present when `partial` is present and the request included a `schema`.",
                      }),
                    ),
                    stopReason: Type.Optional(
                      Type.Literal('credit_limit_reached', {
                        description:
                          'Why a failed run stopped early. `credit_limit_reached` means the run hit its `maxCredits` limit. Only present when status is failed.',
                      }),
                    ),
                    message: Type.Optional(
                      Type.String({
                        description:
                          'A note from the agent about the result. In `chat` mode, a follow-up that asks for no new data is answered here instead of in `data`. On a failed credit-limit stop, it may explain what is incomplete.',
                      }),
                    ),
                    model: Type.Optional(
                      Type.Union(
                        [
                          Type.Literal('spark-2'),
                          Type.Literal('spark-1-pro'),
                          Type.Literal('spark-1-mini'),
                        ],
                        {
                          description:
                            'Model preset used for the agent run. Every new run executes on spark-2; Spark 1 names only appear on legacy runs.',
                          default: 'spark-2',
                        },
                      ),
                    ),
                    effort: Type.Optional(
                      Type.Union(
                        [Type.Literal('low'), Type.Literal('medium'), Type.Literal('high')],
                        {
                          description:
                            'Reasoning budget used for the agent run (only present for runs that set effort)',
                        },
                      ),
                    ),
                    error: Type.Optional(
                      Type.String({
                        description: 'Error message (only present when status is failed)',
                      }),
                    ),
                    expiresAt: Type.Optional(Type.String({ format: 'date-time' })),
                    creditsUsed: Type.Optional(Type.Number()),
                    threadId: Type.Optional(
                      Type.String({
                        format: 'uuid',
                        description: 'The thread this run belongs to.',
                      }),
                    ),
                    threadTurn: Type.Optional(
                      Type.Integer({
                        description: "This run's turn in the thread, starting at 1.",
                      }),
                    ),
                    mode: Type.Optional(
                      Type.Union([Type.Literal('extract'), Type.Literal('chat')]),
                    ),
                    suggestions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          label: Type.Optional(Type.String()),
                          prompt: Type.Optional(Type.String()),
                        }),
                        {
                          description:
                            'Follow-ups the agent offers for the next turn of the thread.',
                        },
                      ),
                    ),
                    pendingApproval: Type.Optional(AgentPendingApprovalSchema),
                    exchange: Type.Optional(AgentExchangeSummarySchema),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
                        examples: ['Invalid job ID format. Job ID must be a valid UUID.'],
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['Agent job not found'] })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(Type.Object({ success: Type.Optional(Type.Boolean()) })),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — the job ID is not a valid UUID.',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
                        examples: ['Invalid job ID format. Job ID must be a valid UUID.'],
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['Agent job not found'] })),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['Agent already finished'] })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String({ format: 'uuid' }) }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    id: Type.Optional(Type.String({ format: 'uuid' })),
                    events: Type.Optional(
                      Type.Array(AgentTraceEventSchema, {
                        description:
                          'Canonical execution events for the run; group by agent.id, then order each group by producerSequence, which is monotonic per emitting agent. artifact.updated events carry the snapshotId values used by the snapshots endpoint.',
                      }),
                    ),
                    creditsUsed: Type.Optional(
                      Type.Number({
                        description:
                          'Credits consumed so far, capped at maxCredits if one was set.',
                      }),
                    ),
                    activeBrowserSessions: Type.Optional(
                      Type.Array(
                        Type.Object({
                          id: Type.Optional(Type.String()),
                          liveViewUrl: Type.Optional(Type.String()),
                          viewport: Type.Optional(
                            Type.Object({
                              width: Type.Optional(Type.Number()),
                              height: Type.Optional(Type.Number()),
                            }),
                          ),
                        }),
                        {
                          description:
                            'Currently active browser sessions (only present when liveView=true).',
                        },
                      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({ examples: ['Trace is only available for Spark 2 extracts'] }),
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['Agent job not found'] })),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ jobId: Type.String({ format: 'uuid' }) }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          liveView: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
        }),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    id: Type.Optional(Type.String({ format: 'uuid' })),
                    snapshotId: Type.Optional(Type.String({ format: 'uuid' })),
                    snapshot: Type.Optional(
                      Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(
                      Type.String({
                        examples: ['Snapshots are only available for Spark 2 extracts'],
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
                toStandardSchemaV1(
                  Type.Object({
                    error: Type.Optional(Type.String({ examples: ['Agent job not found'] })),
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
      toStandardSchemaV1(
        Type.Object({
          jobId: Type.String({ format: 'uuid' }),
          snapshotId: Type.String({ format: 'uuid' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
