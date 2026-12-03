import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const environmentalImpactHandler = new Hono()
  .post(
    '/environmental-impact/estimate',
    sValidator('json', v.object({ sku: v.string(), metadata: v.optional(v.object({})) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environmental-impact/report',
    sValidator('query', v.partial(v.object({ from: v.string(), to: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
