import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const onvifHandler = new Hono().get(
  '/onvif/probe',
  sValidator(
    'query',
    z.object({
      host: z.string().exactOptional(),
      port: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(80)
        .exactOptional(),
      username: z.string().default('').exactOptional(),
      password: z.string().default('').exactOptional(),
      test: z.stringbool().default(false).exactOptional(),
      auth_type: z.string().default('basic').exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
