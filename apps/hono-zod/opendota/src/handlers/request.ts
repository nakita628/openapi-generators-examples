import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const requestHandler = new Hono()
  .get('/request/:jobId', sValidator('param', z.object({ jobId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/request/:match_id',
    sValidator(
      'param',
      z.object({
        match_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
