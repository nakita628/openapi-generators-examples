import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const playlistsHandler = new Hono()
  .get(
    '/playlists',
    tbValidator(
      'query',
      Type.Object({
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('recent_added_first'),
              Type.Literal('oldest_added_first'),
              Type.Literal('name_a_to_z'),
              Type.Literal('name_z_to_a'),
            ],
            { examples: ['recent_added_first'], default: 'recent_added_first' },
          ),
        ),
        page: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        type: Type.Optional(
          Type.Union([Type.Literal('episode_list'), Type.Literal('podcast_list')], {
            examples: ['episode_list'],
            default: 'episode_list',
          }),
        ),
        last_timestamp_ms: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        sort: Type.Optional(
          Type.Union(
            [
              Type.Literal('recent_added_first'),
              Type.Literal('oldest_added_first'),
              Type.Literal('recent_published_first'),
              Type.Literal('oldest_published_first'),
            ],
            { examples: ['recent_added_first'], default: 'recent_added_first' },
          ),
        ),
      }),
    ),
    tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
