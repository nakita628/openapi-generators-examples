import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const topPlayersHandler = new Hono().get(
  '/topPlayers',
  sValidator(
    'query',
    v.partial(
      v.object({
        turbo: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
