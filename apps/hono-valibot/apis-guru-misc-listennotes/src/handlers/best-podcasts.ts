import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const bestPodcastsHandler = new Hono().get(
  '/best_podcasts',
  sValidator(
    'query',
    v.object({
      genre_id: v.optional(v.pipe(v.string(), v.metadata({ examples: [93] }))),
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [2] }),
        ),
      ),
      region: v.pipe(v.optional(v.string(), 'us'), v.metadata({ examples: ['us'] })),
      publisher_region: v.optional(v.string()),
      language: v.optional(v.string()),
      sort: v.optional(
        v.picklist([
          'recent_added_first',
          'oldest_added_first',
          'recent_published_first',
          'oldest_published_first',
          'listen_score',
        ]),
        'recent_added_first',
      ),
      safe_mode: v.pipe(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
          '0',
        ),
        v.metadata({ examples: [0], default: 0 }),
      ),
    }),
  ),
  sValidator('header', v.object({ 'x-listenapi-key': v.string() })),
  (c) => { throw new Error('Not implemented') },
)
