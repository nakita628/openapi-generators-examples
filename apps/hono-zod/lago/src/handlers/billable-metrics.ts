import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [20] })
          .exactOptional(),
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
  .get(
    '/billable_metrics/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['storage'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billable_metrics/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['storage'] }) })),
    sValidator('json', BillableMetricUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billable_metrics/:code',
    sValidator('param', z.object({ code: z.string().meta({ examples: ['storage'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
