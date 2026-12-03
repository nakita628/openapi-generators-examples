import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CreateAgentRunRequestSchema, AgentRunIdSchema } from '../components'

export const agentHandler = new Hono()
  .get(
    '/agent/runs',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Number of results per page'),
        'cursor?': AgentRunIdSchema.describe(
          'Cursor for pagination. Use the `nextCursor` value from the previous run list response.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs',
    sValidator(
      'header',
      type({
        'accept?': type("'application/json' | 'text/event-stream'").describe(
          'Set to `text/event-stream` to receive server-sent events.',
        ),
        'exa-beta?': type('string').describe(
          'Comma-separated beta feature tokens for opting into experimental features.',
        ),
      }),
    ),
    sValidator('json', CreateAgentRunRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id',
    sValidator('param', type({ id: AgentRunIdSchema.describe('Agent run ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agent/runs/:id',
    sValidator('param', type({ id: AgentRunIdSchema.describe('Agent run ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/cancel',
    sValidator('param', type({ id: AgentRunIdSchema.describe('Agent run ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/agent/runs/:id/stop',
    sValidator('param', type({ id: AgentRunIdSchema.describe('Agent run ID.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agent/runs/:id/events',
    sValidator('param', type({ id: AgentRunIdSchema.describe('Agent run ID.') })),
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100')
          .describe('Number of results per page'),
        'cursor?': type('string').describe(
          'Cursor for pagination. Use the `nextCursor` value from the previous event list response.',
        ),
      }),
    ),
    sValidator(
      'header',
      type({
        'accept?': type("'application/json' | 'text/event-stream'").describe(
          'Set to `text/event-stream` to receive server-sent events.',
        ),
        'last-event-id?': type('string').describe(
          'For SSE replay, return only events after this event ID.',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
