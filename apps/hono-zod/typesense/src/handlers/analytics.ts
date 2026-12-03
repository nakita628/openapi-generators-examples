import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        user_id: z.string(),
        name: z.string(),
        n: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    sValidator('query', z.object({ rule_tag: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/rules',
    sValidator('json', z.xor([AnalyticsRuleCreateSchema, z.array(AnalyticsRuleCreateSchema)])),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/rules/:ruleName',
    sValidator('param', z.object({ ruleName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/rules/:ruleName',
    sValidator('param', z.object({ ruleName: z.string() })),
    sValidator('json', AnalyticsRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/rules/:ruleName',
    sValidator('param', z.object({ ruleName: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
