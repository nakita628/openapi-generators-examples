import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AgentSubSchema, AgentSearchRequestSchema } from '../components'

export const agentsHandler = new Hono()
  .get(
    '/agents/subscriptions',
    sValidator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
        'filter[type]?': 'string',
        'filter[node]?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/agents/subscriptions', sValidator('json', AgentSubSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/agents/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/agents/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    sValidator('json', AgentSubSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/agents/subscriptions/:subscriptionId',
    sValidator('param', type({ subscriptionId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/types',
    sValidator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
        'search?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/agents/types/:type',
    sValidator('param', type({ type: 'string' })),
    sValidator(
      'query',
      type({
        'page[limit]?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 1000'),
        'page[cursor]?': 'string',
        'sort?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/agents/search', sValidator('json', AgentSearchRequestSchema), (c) => { throw new Error('Not implemented') })
