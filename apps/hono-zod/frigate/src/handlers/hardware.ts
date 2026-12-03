import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const hardwareHandler = new Hono()
  .get(
    '/hardware/probe',
    sValidator('query', z.object({ refresh: z.stringbool().default(false).exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/hardware/hwaccel',
    sValidator(
      'query',
      z.object({
        detector: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
        codecs: z
          .union([z.string(), z.preprocess((val) => (val === 'null' ? null : val), z.null())])
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
