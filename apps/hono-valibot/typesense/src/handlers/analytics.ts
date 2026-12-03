import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.object({
        user_id: v.string(),
        name: v.string(),
        n: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/analytics/events', sValidator('json', AnalyticsEventSchema), (c) => { throw new Error('Not implemented') })
  .post('/analytics/flush', (c) => { throw new Error('Not implemented') })
  .get('/analytics/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/rules',
    sValidator('query', v.partial(v.object({ rule_tag: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/rules',
    sValidator('json', v.union([AnalyticsRuleCreateSchema, v.array(AnalyticsRuleCreateSchema)])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/rules/:ruleName',
    sValidator('param', v.object({ ruleName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/rules/:ruleName',
    sValidator('param', v.object({ ruleName: v.string() })),
    sValidator('json', AnalyticsRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/rules/:ruleName',
    sValidator('param', v.object({ ruleName: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
