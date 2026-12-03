import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AuditMetadataSchema, ThreatProtectionOverrideSchema } from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent',
    sValidator(
      'query',
      type({
        'before?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent',
    sValidator(
      'json',
      type({
        'urls?': type('string.url[]').describe('Optional list of URLs to constrain the agent to'),
        prompt: type('string')
          .narrow(
            (data, ctx) => [...data].length <= 10000 || ctx.mustBe('at most 10000 characters'),
          )
          .describe('The prompt describing what data to extract'),
        'schema?': type({}).describe('Optional JSON schema to structure the extracted data'),
        'maxCredits?': type('number').describe(
          'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
        ),
        'strictConstrainToURLs?': type('boolean').describe(
          'If true, agent will only visit URLs provided in the urls array',
        ),
        'model?': type("'spark-2' | 'spark-1-mini' | 'spark-1-pro'").describe(
          'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
        ),
        'effort?': type("'low' | 'medium' | 'high'").describe(
          'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
        ),
        'webhook?': type({
          url: type('string.url').describe('The URL to send webhook events to.'),
          'headers?': type({ '[string]': 'string' }).describe(
            'Headers to send to the webhook URL.',
          ),
          'metadata?': type({ '[string]': 'string' }).describe(
            'Custom metadata that will be included in all webhook payloads for this agent job.',
          ),
          'events?': type("'started' | 'action' | 'completed' | 'failed' | 'cancelled'")
            .array()
            .describe('The events to send to the webhook URL. Defaults to all events.'),
        }).describe(
          'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
        ),
        'auditMetadata?': AuditMetadataSchema,
        'threatProtection?': ThreatProtectionOverrideSchema,
        'threadId?': type('string.uuid').describe(
          "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
        ),
        'mode?': type("'extract' | 'chat'").describe(
          "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
        ),
        'exchange?': type({
          'enabled?': type('boolean').describe(
            'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
          ),
          'toolkits?': type('string[]')
            .and(type('unknown[] <= 5'))
            .describe(
              'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
            ),
          'maxCalls?': type('number.integer >= 1 & number.integer <= 30').describe(
            'Most provider calls the agent may make in this turn.',
          ),
          'requireApproval?': type('boolean').describe(
            'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
          ),
          'approve?': type({
            approvalId: type('string.uuid').describe('The `pendingApproval.id` to answer.'),
            'callIds?': type('string[]').describe(
              'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
            ),
            'always?': type('boolean').describe(
              'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
            ),
            '+': 'reject',
          }).describe(
            'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
          ),
          'decline?': type({
            approvalId: type('string.uuid').describe('The `pendingApproval.id` to answer.'),
            '+': 'reject',
          }).describe(
            'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
          ),
          'onTermsRequired?': type("'skip' | 'ask'").describe(
            "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
          ),
          '+': 'reject',
        }).describe(
          "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/agent/:jobId', sValidator('param', type({ jobId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .delete('/agent/:jobId', sValidator('param', type({ jobId: 'string.uuid' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/agent/:jobId/trace',
    sValidator('param', type({ jobId: 'string.uuid' })),
    sValidator('query', type({ 'liveView?': "'true' | 'false'" })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId/snapshots/:snapshotId',
    sValidator('param', type({ jobId: 'string.uuid', snapshotId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
