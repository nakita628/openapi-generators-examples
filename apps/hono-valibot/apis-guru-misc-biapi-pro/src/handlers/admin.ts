import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const adminHandler = new Hono().post(
  '/admin/jwt',
  sValidator(
    'form',
    v.partial(
      v.object({
        duration: v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description(
            "number of minute before the token expiration (0 for token that won't expire unless the client application is deleted) (default: 1)",
          ),
        ),
        scope: v.pipe(v.string(), v.description('scope requested for the token (default: config)')),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
