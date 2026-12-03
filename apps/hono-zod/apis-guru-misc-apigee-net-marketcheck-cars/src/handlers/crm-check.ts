import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const crmCheckHandler = new Hono().get(
  '/crm_check/car/:vin',
  sValidator('param', z.object({ vin: z.string().min(10) })),
  sValidator(
    'query',
    z.object({ api_key: z.string().exactOptional(), sale_date: z.string().min(8) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
