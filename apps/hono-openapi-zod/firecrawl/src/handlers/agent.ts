import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  success: z.boolean().exactOptional(),
                  agents: z
                    .array(
                      z.object({
                        id: z.uuid().exactOptional(),
                        createdAt: z.iso.datetime({ offset: true }).exactOptional(),
                        targetHint: z
                          .string()
                          .meta({
                            description:
                              "Short hint describing the run's target (first URL or prompt)",
                          })
                          .exactOptional(),
                        origin: z
                          .string()
                          .meta({ description: 'Origin of the run (e.g. "api")' })
                          .exactOptional(),
                        integration: z
                          .string()
                          .meta({
                            description: 'Integration identifier, if the run was started with one',
                          })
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
                    .meta({
                      description:
                        'Absolute URL of the next page. Only present when more pages exist.',
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — the before timestamp is invalid.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Invalid before timestamp.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .exactOptional(),
      }),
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
                z.object({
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
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Invalid JSON schema: ...'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '402': {
          description: 'Payment required',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Payment required to access this resource.'] })
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({
                      examples: [
                        "This URL (https://example.com) is blocked by your organization's threat protection policy (rule: blocklist). If you believe this is a mistake, contact your organization administrator to adjust the policy (e.g. whitelist the domain).",
                      ],
                    })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '429': {
          description: 'Too many requests',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Rate limit exceeded.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '500': {
          description: 'Internal server error — the agent service could not be reached.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Failed to passthrough agent request.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'json',
      z.object({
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
              .meta({
                description: 'The events to send to the webhook URL. Defaults to all events.',
              })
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
                z.object({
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
                  threadId: z
                    .uuid()
                    .meta({ description: 'The thread this run belongs to.' })
                    .exactOptional(),
                  threadTurn: z
                    .int()
                    .meta({ description: "This run's turn in the thread, starting at 1." })
                    .exactOptional(),
                  mode: z.enum(['extract', 'chat']).exactOptional(),
                  suggestions: z
                    .array(
                      z.object({
                        label: z.string().exactOptional(),
                        prompt: z.string().exactOptional(),
                      }),
                    )
                    .meta({
                      description: 'Follow-ups the agent offers for the next turn of the thread.',
                    })
                    .exactOptional(),
                  pendingApproval: AgentPendingApprovalSchema.exactOptional(),
                  exchange: AgentExchangeSummarySchema.exactOptional(),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Bad request — the job ID is not a valid UUID.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Invalid job ID format. Job ID must be a valid UUID.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Agent job not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Agent job not found'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ jobId: z.uuid() })),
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
              schema: resolver(z.object({ success: z.boolean().exactOptional() })),
            },
          },
        },
        '400': {
          description: 'Bad request — the job ID is not a valid UUID.',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Invalid job ID format. Job ID must be a valid UUID.'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Agent job not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Agent job not found'] })
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Agent already finished'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ jobId: z.uuid() })),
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
                z.object({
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
                    .meta({
                      description: 'Credits consumed so far, capped at maxCredits if one was set.',
                    })
                    .exactOptional(),
                  activeBrowserSessions: z
                    .array(
                      z.object({
                        id: z.string().exactOptional(),
                        liveViewUrl: z.string().exactOptional(),
                        viewport: z
                          .object({
                            width: z.number().exactOptional(),
                            height: z.number().exactOptional(),
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
                      description:
                        'Currently active browser sessions (only present when liveView=true).',
                    })
                    .exactOptional(),
                }),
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
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Trace is only available for Spark 2 extracts'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Agent job not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Agent job not found'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ jobId: z.uuid() })),
    validator('query', z.object({ liveView: z.enum(['true', 'false']).exactOptional() })),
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
                z.object({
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
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Snapshots are only available for Spark 2 extracts'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
        '404': {
          description: 'Agent job not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  error: z
                    .string()
                    .meta({ examples: ['Agent job not found'] })
                    .exactOptional(),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ jobId: z.uuid(), snapshotId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
