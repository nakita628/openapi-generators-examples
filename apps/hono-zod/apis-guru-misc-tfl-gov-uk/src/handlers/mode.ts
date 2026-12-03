import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const modeHandler = new Hono()
  .get('/Mode/ActiveServiceTypes', (c) => { throw new Error('Not implemented') })
  .get(
    '/Mode/:mode/Arrivals',
    sValidator('param', z.object({ mode: z.string() })),
    sValidator(
      'query',
      z.object({
        count: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
