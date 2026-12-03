import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const thumbnailHandler = new Hono().get(
  '/thumbnail/status/:realm_id_str/:filename',
  sValidator(
    'param',
    z.object({
      realm_id_str: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      filename: z.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
