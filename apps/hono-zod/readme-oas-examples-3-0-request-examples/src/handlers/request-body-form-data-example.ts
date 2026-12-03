import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const requestBodyFormDataExampleHandler = new Hono().post(
  '/requestBody-form-data-example',
  sValidator(
    'form',
    z.object({
      client_id: z.string(),
      client_secret: z.string(),
      scope: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
