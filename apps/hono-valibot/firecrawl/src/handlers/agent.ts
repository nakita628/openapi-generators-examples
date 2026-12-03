import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { AuditMetadataSchema, ThreatProtectionOverrideSchema } from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent',
    sValidator(
      'query',
      v.partial(
        v.object({
          before: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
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
      v.object({
        urls: v.optional(
          v.pipe(
            v.array(v.pipe(v.string(), v.url())),
            v.description('Optional list of URLs to constrain the agent to'),
          ),
        ),
        prompt: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(10000)),
          v.description('The prompt describing what data to extract'),
        ),
        schema: v.optional(
          v.pipe(
            v.object({}),
            v.description('Optional JSON schema to structure the extracted data'),
          ),
        ),
        maxCredits: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Maximum credits to spend on this agent task. Defaults to 2500 if not set. Values above 2,500 are always billed as paid requests.',
            ),
          ),
        ),
        strictConstrainToURLs: v.optional(
          v.pipe(
            v.boolean(),
            v.description('If true, agent will only visit URLs provided in the urls array'),
          ),
        ),
        model: v.pipe(
          v.optional(v.picklist(['spark-2', 'spark-1-mini', 'spark-1-pro']), 'spark-2'),
          v.description(
            'The model to use for the agent task. spark-2 is the default and the model every run executes on. The Spark 1 model names remain accepted for backwards compatibility but are deprecated and route to spark-2.',
          ),
        ),
        effort: v.optional(
          v.pipe(
            v.picklist(['low', 'medium', 'high']),
            v.description(
              'Reasoning budget for the agent task. Every run executes on spark-2, so effort can be sent with or without model.',
            ),
          ),
        ),
        webhook: v.optional(
          v.pipe(
            v.object({
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.description('The URL to send webhook events to.'),
              ),
              headers: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('Headers to send to the webhook URL.'),
                ),
              ),
              metadata: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description(
                    'Custom metadata that will be included in all webhook payloads for this agent job.',
                  ),
                ),
              ),
              events: v.pipe(
                v.optional(
                  v.array(v.picklist(['started', 'action', 'completed', 'failed', 'cancelled'])),
                  ['started', 'action', 'completed', 'failed', 'cancelled'],
                ),
                v.description('The events to send to the webhook URL. Defaults to all events.'),
              ),
            }),
            v.description(
              'A webhook specification object. Subscribes to agent lifecycle events (agent.started, agent.action, agent.completed, agent.failed, agent.cancelled).',
            ),
          ),
        ),
        auditMetadata: v.optional(AuditMetadataSchema),
        threatProtection: v.optional(ThreatProtectionOverrideSchema),
        threadId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              "Continue an existing thread: pass the `threadId` an earlier run returned, and this request runs as that thread's next turn. Omitted `urls`, `schema`, `effort`, `mode` and `exchange` settings carry over from the previous turn. Omit `threadId` to start a new thread.",
            ),
          ),
        ),
        mode: v.pipe(
          v.optional(v.picklist(['extract', 'chat']), 'extract'),
          v.description(
            "`extract` returns the complete structured result in `data` every turn. `chat` lets a follow-up that asks for no new data get a short reply in `message` instead of a re-run. `exchange.requireApproval` needs `chat` on the same request. Omitted on a follow-up turn keeps the thread's mode.",
          ),
        ),
        exchange: v.optional(
          v.pipe(
            v.strictObject({
              enabled: v.pipe(
                v.optional(v.boolean(), true),
                v.description(
                  'Let the agent call Alexandria providers. Defaults to `true` once `exchange` is sent; send `false` to turn providers off for a turn of a thread.',
                ),
              ),
              toolkits: v.optional(
                v.pipe(
                  v.pipe(v.array(v.string()), v.maxLength(5)),
                  v.description(
                    'Pin up to 5 providers by slug, for example `["apollo"]`. The agent then uses only those. Empty or omitted means every provider your team can use.',
                  ),
                ),
              ),
              maxCalls: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(30)), 16),
                v.description('Most provider calls the agent may make in this turn.'),
              ),
              requireApproval: v.pipe(
                v.optional(v.boolean(), false),
                v.description(
                  'Before any paid provider call, end the turn with a `pendingApproval` of kind `calls` that you approve or decline on the next turn. Requires `mode: "chat"` on the same request, including on a follow-up.',
                ),
              ),
              approve: v.optional(
                v.pipe(
                  v.strictObject({
                    approvalId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The `pendingApproval.id` to answer.'),
                    ),
                    callIds: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description(
                          'Run only these calls from the approval. Defaults to all of them. Ignored on a `terms` approval.',
                        ),
                      ),
                    ),
                    always: v.pipe(
                      v.optional(v.boolean(), false),
                      v.description(
                        'Stop asking for approval for the rest of the thread. Ignored on a `terms` approval.',
                      ),
                    ),
                  }),
                  v.description(
                    'Answer yes to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`.',
                  ),
                ),
              ),
              decline: v.optional(
                v.pipe(
                  v.strictObject({
                    approvalId: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
                        ),
                      ),
                      v.description('The `pendingApproval.id` to answer.'),
                    ),
                  }),
                  v.description(
                    'Answer no to the `pendingApproval` the previous turn of this thread ended on. Needs `threadId`. A declined `terms` offer keeps its providers out of the rest of the thread.',
                  ),
                ),
              ),
              onTermsRequired: v.pipe(
                v.optional(v.picklist(['skip', 'ask']), 'skip'),
                v.description(
                  "What to do when a provider the agent would use needs data terms your team has not accepted. Such providers are never called. `skip` answers with accepted providers and lists the others in `exchange.skippedProviders`; `ask` also ends the turn with a `terms` `pendingApproval` and `exchange.requiresAction`. Omitted on a follow-up turn keeps the previous turn's value. See [Data providers that need terms](https://docs.firecrawl.dev/features/agent#data-providers-that-need-terms).",
                ),
              ),
            }),
            v.description(
              "Let the agent call your team's [Alexandria](https://docs.firecrawl.dev/features/alexandria) data providers during the run. Without this object the run uses the web only (a follow-up turn inherits the previous turn's settings). See [Use your connected Alexandria tools](https://docs.firecrawl.dev/features/agent#use-your-connected-alexandria-tools).",
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent/:jobId',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId/trace',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('query', v.partial(v.object({ liveView: v.picklist(['true', 'false']) }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/:jobId/snapshots/:snapshotId',
    sValidator(
      'param',
      v.object({
        jobId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        snapshotId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
