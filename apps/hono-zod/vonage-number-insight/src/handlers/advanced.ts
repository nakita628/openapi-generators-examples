import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const advancedHandler = new Hono()
  .get(
    '/advanced/async/:format',
    sValidator('param', z.object({ format: z.enum(['json', 'xml']) })),
    sValidator(
      'query',
      z.object({
        callback: z.string(),
        number: z.string().regex(/^[0-9-+\(\)\s]*$/),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
        cnam: z.stringbool().default(false).exactOptional(),
        ip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/advanced/:format',
    sValidator('param', z.object({ format: z.enum(['json', 'xml']) })),
    sValidator(
      'query',
      z.object({
        real_time_data: z.stringbool().exactOptional(),
        number: z.string().regex(/^[0-9-+\(\)\s]*$/),
        country: z
          .string()
          .regex(/[A-Z]{2}/)
          .exactOptional(),
        cnam: z.stringbool().default(false).exactOptional(),
        ip: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
