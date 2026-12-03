import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const cleanHandler = new Hono()
  .get('/clean', (c) => { throw new Error('Not implemented') })
  .get(
    '/clean/:scanId',
    sValidator(
      'param',
      z.object({
        scanId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
