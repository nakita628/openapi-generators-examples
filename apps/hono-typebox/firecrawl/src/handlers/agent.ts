import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { AuditMetadataSchema, ThreatProtectionOverrideSchema } from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent',
    tbValidator(
      'query',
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent',
    tbValidator(
      'json',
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
          Type.Object({}, { description: 'Optional JSON schema to structure the extracted data' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent/:jobId',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId/trace',
    tbValidator('param', Type.Object({ jobId: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'query',
      Type.Object({
        liveView: Type.Optional(Type.Union([Type.Literal('true'), Type.Literal('false')])),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId/snapshots/:snapshotId',
    tbValidator(
      'param',
      Type.Object({
        jobId: Type.String({ format: 'uuid' }),
        snapshotId: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
