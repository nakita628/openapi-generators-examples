import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const usersHandler = new Hono()
  .get(
    '/users/:user_id',
    tbValidator(
      'param',
      Type.Object({
        user_id: Type.String({
          description:
            "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
          examples: ['smedjan'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/users/:user_id/playlists',
    tbValidator(
      'param',
      Type.Object({
        user_id: Type.String({
          description:
            "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
          examples: ['smedjan'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 50,
              () => 'must be <= 50',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/playlists',
    tbValidator(
      'param',
      Type.Object({
        user_id: Type.String({
          description:
            "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
          examples: ['smedjan'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          collaborative: Type.Optional(
            Type.Boolean({
              description:
                'Defaults to `false`. If `true` the playlist will be collaborative. _**Note**: to create a collaborative playlist you must also set `public` to `false`. To create collaborative playlists you must have granted `playlist-modify-private` and `playlist-modify-public` [scopes](/documentation/general/guides/authorization-guide/#list-of-scopes)._\n',
            }),
          ),
          description: Type.Optional(
            Type.String({
              description:
                'value for playlist description as displayed in Spotify Clients and in the Web API.\n',
            }),
          ),
          name: Type.String({
            description:
              'The name for the new playlist, for example `"Your Coolest Playlist"`. This name does not need to be unique; a user may have several playlists with the same name.\n',
          }),
          public: Type.Optional(
            Type.Boolean({
              description:
                'Defaults to `true`. If `true` the playlist will be public, if `false` it will be private. To be able to create private playlists, the user must have granted the `playlist-modify-private` [scope](/documentation/general/guides/authorization-guide/#list-of-scopes)\n',
            }),
          ),
        },
        {
          examples: [
            { description: 'New playlist description', name: 'New Playlist', public: false },
          ],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
