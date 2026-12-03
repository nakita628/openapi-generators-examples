import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { VariantKeySchema, SpeedSchema } from '../components'

export const lichessHandler = new Hono().get(
  '/lichess',
  sValidator(
    'query',
    v.object({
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
      ratings: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                enum: [0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500],
              }),
              v.transform((input) => Number(input)),
              v.union([
                v.literal(0),
                v.literal(1000),
                v.literal(1200),
                v.literal(1400),
                v.literal(1600),
                v.literal(1800),
                v.literal(2000),
                v.literal(2200),
                v.literal(2500),
              ]),
            ),
          ),
        ),
      ),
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
            v.metadata({ type: 'integer', maximum: 4 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(4),
          ),
          '4',
        ),
        v.metadata({ default: 4 }),
      ),
      recentGames: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', maximum: 4 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.maxValue(4),
          ),
          '4',
        ),
        v.metadata({ default: 4 }),
      ),
      history: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        'false',
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
