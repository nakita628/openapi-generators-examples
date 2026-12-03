import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  AnalyticsEventSchema,
  AnalyticsRuleCreateSchema,
  AnalyticsRuleUpdateSchema,
} from '../components'

export const analyticsHandler = new Hono()
  .get(
    '/analytics/events',
    tbValidator(
      'query',
      Type.Object({
        user_id: Type.String(),
        name: Type.String(),
        n: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/analytics/events', tbValidator('json', AnalyticsEventSchema), (c) => { throw new Error('Not implemented') })
  .post('/analytics/flush', (c) => { throw new Error('Not implemented') })
  .get('/analytics/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/analytics/rules',
    tbValidator('query', Type.Object({ rule_tag: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/analytics/rules',
    tbValidator(
      'json',
      Type.Union([AnalyticsRuleCreateSchema, Type.Array(AnalyticsRuleCreateSchema)]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/analytics/rules/:ruleName',
    tbValidator('param', Type.Object({ ruleName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/analytics/rules/:ruleName',
    tbValidator('param', Type.Object({ ruleName: Type.String() })),
    tbValidator('json', AnalyticsRuleUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/analytics/rules/:ruleName',
    tbValidator('param', Type.Object({ ruleName: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
