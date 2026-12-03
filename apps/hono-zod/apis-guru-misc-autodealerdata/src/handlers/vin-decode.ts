import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const vinDecodeHandler = new Hono().get(
  '/vinDecode',
  sValidator(
    'query',
    z.object({
      jwt: z.string(),
      vin: z.string(),
      passEmpty: z.stringbool().default(false).exactOptional(),
      includeRecall: z.stringbool().default(true).exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
