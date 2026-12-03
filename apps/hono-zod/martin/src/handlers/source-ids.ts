import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const sourceIdsHandler = new Hono()
  .get('/:source_ids', sValidator('param', z.object({ source_ids: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/:source_ids/:z/:x/:y',
    sValidator(
      'param',
      z.object({
        source_ids: z.string(),
        z: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        x: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
        y: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
