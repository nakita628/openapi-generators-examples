import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const mastersHandler = new Hono()
  .get(
    '/masters',
    sValidator(
      'query',
      v.object({
        fen: v.optional(v.string()),
        play: v.optional(v.string(), ''),
        since: v.optional(v.string(), '1952-01'),
        until: v.optional(v.string(), '3000-12'),
        moves: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '12',
          ),
          v.metadata({ default: 12 }),
        ),
        topGames: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 15 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(15),
            ),
            '15',
          ),
          v.metadata({ default: 15 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/masters/pgn/:gameId', sValidator('param', v.object({ gameId: v.string() })), (c) => { throw new Error('Not implemented') })
