import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const decodeStringHandler = new Hono().post(
  '/DecodeString',
  sValidator(
    'json',
    v.pipe(
      v.object({
        source: v.pipe(v.string(), v.description('Encoded string variable or text value')),
      }),
      v.metadata({ examples: [{ source: 'VGhlIGJyb3duIGNvdw==' }] }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
