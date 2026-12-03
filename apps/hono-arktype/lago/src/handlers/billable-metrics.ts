import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  BillableMetricCreateInputSchema,
  BillableMetricEvaluateExpressionInputSchema,
  BillableMetricUpdateInputSchema,
} from '../components'

export const billableMetricsHandler = new Hono()
  .get(
    '/billable_metrics',
    sValidator(
      'query',
      type({
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'per_page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/billable_metrics', sValidator('json', BillableMetricCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/billable_metrics/evaluate_expression',
    sValidator('json', BillableMetricEvaluateExpressionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/billable_metrics/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .put(
    '/billable_metrics/:code',
    sValidator('param', type({ code: 'string' })),
    sValidator('json', BillableMetricUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/billable_metrics/:code', sValidator('param', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
