import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { AuditMetadataSchema, ThreatProtectionOverrideSchema } from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent',
    sValidator(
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
    sValidator(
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
  .get('/agent/:jobId', sValidator('param', z.object({ jobId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .delete('/agent/:jobId', sValidator('param', z.object({ jobId: z.uuid() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/agent/:jobId/trace',
    sValidator('param', z.object({ jobId: z.uuid() })),
    sValidator('query', z.object({ liveView: z.enum(['true', 'false']).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId/snapshots/:snapshotId',
    sValidator('param', z.object({ jobId: z.uuid(), snapshotId: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
