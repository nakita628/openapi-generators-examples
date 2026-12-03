import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MarkTypeSchema, MarkedEpisodeSchema } from '../components'

export const scrobbleHandler = new Hono()
  .post(
    '/scrobble/episodes',
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          episode_id: Type.Optional(Type.Integer({ description: 'The TVmaze episode ID' })),
          marked_at: Type.Optional(
            Type.Integer({
              description:
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            }),
          ),
          type: Type.Optional(MarkTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/scrobble/episodes/:episode_id',
    tbValidator(
      'param',
      Type.Object({
        episode_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('json', MarkedEpisodeSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scrobble/shows',
    tbValidator(
      'query',
      Type.Object({
        tvmaze_id: Type.Optional(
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
        thetvdb_id: Type.Optional(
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
        imdb_id: Type.Optional(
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
      }),
    ),
    tbValidator(
      'json',
      Type.Array(
        Type.Object({
          airdate: Type.Optional(
            Type.String({ format: 'date', description: 'The episode airdate' }),
          ),
          episode: Type.Optional(Type.Integer({ description: 'The episode number' })),
          marked_at: Type.Optional(
            Type.Integer({
              description:
                'Epoch timestamp for when the user watched the episode, or 0 for unknown.',
            }),
          ),
          season: Type.Optional(Type.Integer({ description: 'The season number' })),
          type: Type.Optional(MarkTypeSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/scrobble/shows/:show_id',
    tbValidator(
      'param',
      Type.Object({
        show_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator('query', Type.Object({ embed: Type.Optional(Type.Literal('episode')) })),
    (c) => { throw new Error('Not implemented') },
  )
