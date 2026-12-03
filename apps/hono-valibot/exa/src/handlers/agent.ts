import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CreateAgentRunRequestSchema, AgentRunIdSchema } from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent/runs',
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Number of results per page'),
          v.metadata({ default: 20 }),
        ),
        cursor: v.optional(
          v.pipe(
            AgentRunIdSchema,
            v.description(
              'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
            ),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs',
    sValidator(
      'header',
      v.partial(
        v.object({
          accept: v.pipe(
            v.picklist(['application/json', 'text/event-stream']),
            v.description('Set to `text/event-stream` to receive server-sent events.'),
          ),
          'exa-beta': v.pipe(
            v.string(),
            v.description(
              'Comma-separated beta feature tokens for opting into experimental features.',
            ),
          ),
        }),
      ),
    ),
    sValidator('json', CreateAgentRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id',
    sValidator('param', v.object({ id: v.pipe(AgentRunIdSchema, v.description('Agent run ID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent/runs/:id',
    sValidator('param', v.object({ id: v.pipe(AgentRunIdSchema, v.description('Agent run ID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/cancel',
    sValidator('param', v.object({ id: v.pipe(AgentRunIdSchema, v.description('Agent run ID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/stop',
    sValidator('param', v.object({ id: v.pipe(AgentRunIdSchema, v.description('Agent run ID.')) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id/events',
    sValidator('param', v.object({ id: v.pipe(AgentRunIdSchema, v.description('Agent run ID.')) })),
    sValidator(
      'query',
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '20',
          ),
          v.description('Number of results per page'),
          v.metadata({ default: 20 }),
        ),
        cursor: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
            ),
          ),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          accept: v.pipe(
            v.picklist(['application/json', 'text/event-stream']),
            v.description('Set to `text/event-stream` to receive server-sent events.'),
          ),
          'last-event-id': v.pipe(
            v.string(),
            v.description('For SSE replay, return only events after this event ID.'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
