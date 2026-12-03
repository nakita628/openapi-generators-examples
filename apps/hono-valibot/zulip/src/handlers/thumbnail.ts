import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const thumbnailHandler = new Hono().get(
  '/thumbnail/status/:realm_id_str/:filename',
  sValidator(
    'param',
    v.object({
      realm_id_str: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      filename: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
