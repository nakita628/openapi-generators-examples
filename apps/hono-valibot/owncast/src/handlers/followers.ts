import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const followersHandler = new Hono().get(
  '/followers',
  sValidator(
    'query',
    v.partial(
      v.object({
        offset: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The number of items to skip before starting to collect the result set'),
        ),
        limit: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('The numbers of items to return'),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
