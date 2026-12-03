import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const caseCountAnalyticsByCaseFiledDateHandler = new Hono().get(
  '/caseCountAnalyticsByCaseFiledDate',
  sValidator(
    'query',
    z.object({
      q: z.string().max(2048).exactOptional(),
      pageNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      ),
      groupBy: z.enum(['Yearly', 'Quarterly', 'Monthly', 'Weekly']),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
