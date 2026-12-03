import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const urlDecodeHandler = new Hono().post(
  '/URLDecode',
  sValidator(
    'json',
    v.pipe(
      v.object({
        source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
      }),
      v.metadata({ examples: [{ source: 'The%20brown%20cow' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
