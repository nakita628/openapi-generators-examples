import { t, type UnwrapSchema } from 'elysia'
import { ErrorObjectSchema } from '../../components/schemas'

export const UsersModel = {
  getUsersProfileParams: t.Object({
    user_id: t.String({
      example: 'smedjan',
      title: 'User ID',
      description: "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
    }),
  }),
  getUsersProfileResponse401: t.Object({ error: ErrorObjectSchema }),
  getUsersProfileResponse403: t.Object({ error: ErrorObjectSchema }),
  getUsersProfileResponse429: t.Object({ error: ErrorObjectSchema }),
  getListUsersPlaylistsParams: t.Object({
    user_id: t.String({
      example: 'smedjan',
      title: 'User ID',
      description: "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
    }),
  }),
  getListUsersPlaylistsQuery: t.Object({
    limit: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 50,
        example: 10,
        title: 'Limit',
        description:
          'The maximum number of items to return. Default: 20. Minimum: 1. Maximum: 50.\n',
        default: 20,
      }),
    ),
    offset: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        example: 5,
        title: 'Offset',
        description:
          'The index of the first playlist to return. Default:\n0 (the first object). Maximum offset: 100.000\\. Use with `limit` to get the\nnext set of playlists.\n',
        default: 0,
      }),
    ),
  }),
  getListUsersPlaylistsResponse401: t.Object({ error: ErrorObjectSchema }),
  getListUsersPlaylistsResponse403: t.Object({ error: ErrorObjectSchema }),
  getListUsersPlaylistsResponse429: t.Object({ error: ErrorObjectSchema }),
  createPlaylistParams: t.Object({
    user_id: t.String({
      example: 'smedjan',
      title: 'User ID',
      description: "The user's [Spotify user ID](/documentation/web-api/#spotify-uris-and-ids).\n",
    }),
  }),
  createPlaylistBody: t.Object(
    {
      collaborative: t.Optional(
        t.Boolean({
          description:
            'Defaults to `false`. If `true` the playlist will be collaborative. _**Note**: to create a collaborative playlist you must also set `public` to `false`. To create collaborative playlists you must have granted `playlist-modify-private` and `playlist-modify-public` [scopes](/documentation/general/guides/authorization-guide/#list-of-scopes)._\n',
        }),
      ),
      description: t.Optional(
        t.String({
          description:
            'value for playlist description as displayed in Spotify Clients and in the Web API.\n',
        }),
      ),
      name: t.String({
        description:
          'The name for the new playlist, for example `"Your Coolest Playlist"`. This name does not need to be unique; a user may have several playlists with the same name.\n',
      }),
      public: t.Optional(
        t.Boolean({
          description:
            'Defaults to `true`. If `true` the playlist will be public, if `false` it will be private. To be able to create private playlists, the user must have granted the `playlist-modify-private` [scope](/documentation/general/guides/authorization-guide/#list-of-scopes)\n',
        }),
      ),
    },
    { example: { description: 'New playlist description', name: 'New Playlist', public: false } },
  ),
  createPlaylistResponse401: t.Object({ error: ErrorObjectSchema }),
  createPlaylistResponse403: t.Object({ error: ErrorObjectSchema }),
  createPlaylistResponse429: t.Object({ error: ErrorObjectSchema }),
} as const

export type UsersModel = { [k in keyof typeof UsersModel]: UnwrapSchema<(typeof UsersModel)[k]> }
