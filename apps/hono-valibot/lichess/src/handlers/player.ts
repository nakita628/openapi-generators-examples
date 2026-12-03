import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VariantKeySchema, SpeedSchema } from '../components'

export const playerHandler = new Hono().get(
  '/player',
  sValidator(
    'query',
    v.object({
      player: v.string(),
      color: v.picklist(['white', 'black']),
      variant: v.optional(VariantKeySchema, 'standard'),
      fen: v.optional(v.string()),
      play: v.optional(v.string(), ''),
      speeds: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(SpeedSchema),
        ),
      ),
      modes: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['casual', 'rated'])),
        ),
      ),
      since: v.optional(v.string(), '1952-01'),
      until: v.optional(v.string(), '3000-12'),
      moves: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      recentGames: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 8 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(8),
          ),
          '8',
        ),
        v.metadata({ default: 8 }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
