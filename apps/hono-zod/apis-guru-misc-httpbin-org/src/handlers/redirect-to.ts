import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const redirectToHandler = new Hono()
  .get(
    '/redirect-to',
    sValidator(
      'query',
      z.object({
        url: z.string(),
        status_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/redirect-to',
    sValidator(
      'form',
      z.object({
        status_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        url: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/redirect-to',
    sValidator(
      'form',
      z.object({
        status_code: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        url: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/redirect-to', (c) => { throw new Error('Not implemented') })
  .patch('/redirect-to', (c) => { throw new Error('Not implemented') })
  .on('TRACE', '/redirect-to', (c) => { throw new Error('Not implemented') })
