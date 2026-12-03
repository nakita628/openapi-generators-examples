import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const userActionsJsonHandler = new Hono().get(
  '/user_actions.json',
  sValidator(
    'query',
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      username: v.string(),
      filter: v.string(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
