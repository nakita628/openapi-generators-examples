import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ForbiddenResponse,
  OnePlaylistResponse,
  OnePublicUserResponse,
  PagedPlaylistsResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

export const usersHandler = new Hono()
  .get(
    '/users/:user_id',
    describeRoute({
      description: 'Get public profile information about a Spotify user.\n',
      operationId: 'get-users-profile',
      responses: {
        '200': OnePublicUserResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: [] }],
      summary: "Get User's Profile\n",
      tags: ['Users'],
    }),
    validator(
      'param',
      z.object({
        user_id: z
          .string()
          .meta({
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
    describeRoute({
      description: 'Get a list of the playlists owned or followed by a Spotify user.\n',
      operationId: 'get-list-users-playlists',
      responses: {
        '200': PagedPlaylistsResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: ['playlist-read-private', 'playlist-read-collaborative'] }],
      summary: "Get User's Playlists\n",
      tags: ['Playlists', 'Users'],
    }),
    validator(
      'param',
      z.object({
        user_id: z
          .string()
          .meta({
            description:
              "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
            examples: ['smedjan'],
          }),
      }),
    ),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(50),
          )
          .default(20)
          .meta({
            description:
              'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
            examples: [10],
          })
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .meta({
            description:
              'The index of the first playlist to return. Default:\n0 (the first object). Maximum offset: 100.000\\. Use with `limit` to get the\nnext set of playlists.\n',
            examples: [5],
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/users/:user_id/playlists',
    describeRoute({
      description:
        'Create a playlist for a Spotify user. (The playlist will be empty until\nyou [add tracks](/documentation/web-api/reference/#/operations/add-tracks-to-playlist).)\n',
      operationId: 'create-playlist',
      responses: {
        '201': OnePlaylistResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: ['playlist-modify-public', 'playlist-modify-private'] }],
      summary: 'Create Playlist\n',
      tags: ['Playlists', 'Library'],
    }),
    validator(
      'param',
      z.object({
        user_id: z
          .string()
          .meta({
            description:
              "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
            examples: ['smedjan'],
          }),
      }),
    ),
    validator(
      'json',
      z
        .looseObject({
          collaborative: z
            .boolean()
            .meta({
              description:
                'Defaults to `false`. If `true` the playlist will be collaborative. _**Note**: to create a collaborative playlist you must also set `public` to `false`. To create collaborative playlists you must have granted `playlist-modify-private` and `playlist-modify-public` [scopes](/documentation/general/guides/authorization-guide/#list-of-scopes)._\n',
            })
            .exactOptional(),
          description: z
            .string()
            .meta({
              description:
                'value for playlist description as displayed in Spotify Clients and in the Web API.\n',
            })
            .exactOptional(),
          name: z
            .string()
            .meta({
              description:
                'The name for the new playlist, for example `"Your Coolest Playlist"`. This name does not need to be unique; a user may have several playlists with the same name.\n',
            }),
          public: z
            .boolean()
            .meta({
              description:
                'Defaults to `true`. If `true` the playlist will be public, if `false` it will be private. To be able to create private playlists, the user must have granted the `playlist-modify-private` [scope](/documentation/general/guides/authorization-guide/#list-of-scopes)\n',
            })
            .exactOptional(),
        })
        .meta({
          examples: [
            { description: 'New playlist description', name: 'New Playlist', public: false },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
