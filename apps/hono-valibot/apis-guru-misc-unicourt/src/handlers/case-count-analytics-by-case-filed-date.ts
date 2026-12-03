import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const caseCountAnalyticsByCaseFiledDateHandler = new Hono().get(
  '/caseCountAnalyticsByCaseFiledDate',
  sValidator(
    'query',
    v.object({
      q: v.optional(v.pipe(v.string(), v.maxCodePoints(2048))),
      pageNumber: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
      groupBy: v.picklist(['Yearly', 'Quarterly', 'Monthly', 'Weekly']),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
