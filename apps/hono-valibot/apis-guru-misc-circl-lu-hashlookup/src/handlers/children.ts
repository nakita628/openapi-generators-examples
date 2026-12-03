import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const childrenHandler = new Hono().get(
  '/children/:sha1/:count/:cursor',
  sValidator(
    'param',
    v.object({
      sha1: v.string(),
      count: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
