import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const caseCountAnalyticsByJurisdictionGeoHandler = new Hono().get(
  '/caseCountAnalyticsByJurisdictionGeo',
  sValidator(
    'query',
    z.object({
      q: z.string().max(2048).exactOptional(),
      pageNumber: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
