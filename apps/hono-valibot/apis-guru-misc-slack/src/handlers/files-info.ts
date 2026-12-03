import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const filesInfoHandler = new Hono().get(
  '/files.info',
  sValidator(
    'query',
    v.partial(
      v.object({
        token: v.string(),
        file: v.string(),
        count: v.string(),
        page: v.string(),
        limit: v.pipe(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
