import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IncidentModifiedAtSchema, VideogameSlugSchema } from '../components'

export const incidentsHandler = new Hono().get(
  '/incidents',
  sValidator(
    'query',
    v.object({
      page: v.optional(
        v.union([
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer', minimum: 1 }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(1),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
          v.strictObject({
            number: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                ),
                '1',
              ),
              v.metadata({ default: 1 }),
            ),
            size: v.pipe(
              v.optional(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(1),
                  v.maxValue(100),
                ),
                '50',
              ),
              v.metadata({ default: 50 }),
            ),
          }),
        ]),
      ),
      per_page: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(100),
          ),
          '50',
        ),
        v.metadata({ default: 50 }),
      ),
      type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['league', 'match', 'player', 'serie', 'team', 'tournament'])),
          v.minLength(1),
        ),
      ),
      since: v.optional(IncidentModifiedAtSchema),
      videogame: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.union([
                v.pipe(
                  v.pipe(
                    v.string(),
                    v.regex(/^-?(?:0|[1-9]\d*)$/),
                    v.metadata({ type: 'integer', enum: [1, 3, 4, 14, 20, 22, 23, 24, 25, 26] }),
                    v.transform((input) => Number(input)),
                    v.union([
                      v.literal(1),
                      v.literal(3),
                      v.literal(4),
                      v.literal(14),
                      v.literal(20),
                      v.literal(22),
                      v.literal(23),
                      v.literal(24),
                      v.literal(25),
                      v.literal(26),
                    ]),
                  ),
                  v.description('A videogame ID'),
                ),
                VideogameSlugSchema,
              ]),
              v.description('A videogame ID or slug'),
            ),
          ),
          v.minLength(1),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
