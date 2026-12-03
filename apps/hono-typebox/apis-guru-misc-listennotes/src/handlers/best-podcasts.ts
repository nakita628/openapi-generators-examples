import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const bestPodcastsHandler = new Hono().get(
  '/best_podcasts',
  tbValidator(
    'query',
    Type.Object({
      genre_id: Type.Optional(Type.String({ examples: [93] })),
      page: Type.Optional(
        Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      ),
      region: Type.Optional(Type.String({ examples: ['us'], default: 'us' })),
      publisher_region: Type.Optional(Type.String()),
      language: Type.Optional(Type.String()),
      sort: Type.Optional(
        Type.Union(
          [
            Type.Literal('recent_added_first'),
            Type.Literal('oldest_added_first'),
            Type.Literal('recent_published_first'),
            Type.Literal('oldest_published_first'),
            Type.Literal('listen_score'),
          ],
          { default: 'recent_added_first' },
        ),
      ),
      safe_mode: Type.Optional(
        Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0], default: 0 }),
      ),
    }),
  ),
  tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
