import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  AnalyticsEventSchema,
  AnalyticsRuleCreateSchema,
  AnalyticsRuleUpdateSchema,
} from '../components'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/events',
    sValidator(
      'query',
      type({
        user_id: 'string',
        name: 'string',
        n: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/analytics/events', sValidator('json', AnalyticsEventSchema), (c) => { throw new Error('Not implemented') })
  .post('/analytics/flush', (c) => { throw new Error('Not implemented') })
  .get('/analytics/status', (c) => { throw new Error('Not implemented') })
  .get('/analytics/rules', sValidator('query', type({ 'rule_tag?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post(
    '/analytics/rules',
    sValidator('json', type(AnalyticsRuleCreateSchema).or(type(AnalyticsRuleCreateSchema).array())),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/analytics/rules/:ruleName', sValidator('param', type({ ruleName: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/analytics/rules/:ruleName',
    sValidator('param', type({ ruleName: 'string' })),
    sValidator('json', AnalyticsRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/rules/:ruleName',
    sValidator('param', type({ ruleName: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
