import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const environmentalImpactHandler = new Hono()
  .post(
    '/environmental-impact/estimate',
    sValidator('json', z.object({ sku: z.string(), metadata: z.object({}).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/environmental-impact/report',
    sValidator(
      'query',
      z.object({ from: z.string().exactOptional(), to: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
