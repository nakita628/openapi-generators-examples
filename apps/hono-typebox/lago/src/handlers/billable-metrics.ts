import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  BillableMetricCreateInputSchema,
  BillableMetricEvaluateExpressionInputSchema,
  BillableMetricUpdateInputSchema,
} from '../components'

export const billableMetricsHandler = new Hono()
  .get(
    '/billable_metrics',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        per_page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/billable_metrics', tbValidator('json', BillableMetricCreateInputSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/billable_metrics/evaluate_expression',
    tbValidator('json', BillableMetricEvaluateExpressionInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/billable_metrics/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['storage'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/billable_metrics/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['storage'] }) })),
    tbValidator('json', BillableMetricUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/billable_metrics/:code',
    tbValidator('param', Type.Object({ code: Type.String({ examples: ['storage'] }) })),
    (c) => { throw new Error('Not implemented') },
  )
