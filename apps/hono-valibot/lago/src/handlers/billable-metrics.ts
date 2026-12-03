import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1] }),
          ),
          per_page: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [20] }),
          ),
        }),
      ),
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
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billable_metrics/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }),
    ),
    sValidator('json', BillableMetricUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billable_metrics/:code',
    sValidator(
      'param',
      v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['storage'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
