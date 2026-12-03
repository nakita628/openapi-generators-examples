import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const crmCheckHandler = new Hono().get(
  '/crm_check/car/:vin',
  sValidator('param', v.object({ vin: v.pipe(v.string(), v.minCodePoints(10)) })),
  sValidator(
    'query',
    v.object({
      api_key: v.optional(v.string()),
      sale_date: v.pipe(v.string(), v.minCodePoints(8)),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
