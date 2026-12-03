import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { AuditMetadataSchema, ThreatProtectionOverrideSchema } from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent/:jobId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId/trace',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ jobId: Schema.String.check(Schema.isUUID()) })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ liveView: Schema.optionalKey(Schema.Literals(['true', 'false'])) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId/snapshots/:snapshotId',
    sValidator(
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
