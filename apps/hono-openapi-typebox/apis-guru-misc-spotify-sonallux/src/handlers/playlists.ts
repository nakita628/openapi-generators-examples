import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ArrayOfBooleansResponse,
  ArrayOfImagesResponse,
  ForbiddenResponse,
  OnePlaylistResponse,
  PagingPlaylistTrackObjectResponse,
  PlaylistSnapshotIdResponse,
  TooManyRequestsResponse,
  UnauthorizedResponse,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const playlistsHandler = new Hono()
  .get(
    '/playlists/:playlist_id',
    describeRoute({
      description: 'Get a playlist owned by a Spotify user.\n',
      operationId: 'get-playlist',
      responses: {
        '200': OnePlaylistResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: [] }],
      summary: 'Get Playlist\n',
      tags: ['Playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          market: Type.Optional(
            Type.String({
              description:
                'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
              examples: ['ES'],
            }),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                "Filters for the query: a comma-separated list of the\nfields to return. If omitted, all fields are returned. For example, to get\njust the playlist''s description and URI: `fields=description,uri`. A dot\nseparator can be used to specify non-reoccurring fields, while parentheses\ncan be used to specify reoccurring fields within objects. For example, to\nget just the added date and user ID of the adder: `fields=tracks.items(added_at,added_by.id)`.\nUse multiple parentheses to drill down into nested objects, for example: `fields=tracks.items(track(name,href,album(name,href)))`.\nFields can be excluded by prefixing them with an exclamation mark, for example:\n`fields=tracks.items(track(name,href,album(!name,href)))`\n",
              examples: ['items(added_by.id,track(name,href,album(name,href)))'],
            }),
          ),
          additional_types: Type.Optional(
            Type.String({
              description:
                'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/playlists/:playlist_id',
    describeRoute({
      description:
        "Change a playlist's name and public/private state. (The user must, of\ncourse, own the playlist.)\n",
      operationId: 'change-playlist-details',
      responses: {
        '200': { description: 'Playlist updated' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: ['playlist-modify-public', 'playlist-modify-private'] }],
      summary: 'Change Playlist Details\n',
      tags: ['Playlists', 'Library'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            collaborative: Type.Optional(
              Type.Boolean({
                description:
                  'If `true`, the playlist will become collaborative and other users will be able to modify the playlist in their Spotify client. <br/>\n_**Note**: You can only set `collaborative` to `true` on non-public playlists._\n',
              }),
            ),
            description: Type.Optional(
              Type.String({
                description:
                  'Value for playlist description as displayed in Spotify Clients and in the Web API.\n',
              }),
            ),
            name: Type.Optional(
              Type.String({
                description:
                  'The new name for the playlist, for example `"My New Playlist Title"`\n',
              }),
            ),
            public: Type.Optional(
              Type.Boolean({
                description:
                  'If `true` the playlist will be public, if `false` it will be private.\n',
              }),
            ),
          },
          {
            examples: [
              {
                description: 'Updated playlist description',
                name: 'Updated Playlist Name',
                public: false,
              },
            ],
          },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/playlists/:playlist_id/followers',
    describeRoute({
      description: 'Add the current user as a follower of a playlist.\n',
      operationId: 'follow-playlist',
      responses: {
        '200': { description: 'Playlist followed' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: ['playlist-modify-public', 'playlist-modify-private'] }],
      summary: 'Follow Playlist\n',
      tags: ['Users', 'Playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            public: Type.Optional(
              Type.Boolean({
                description:
                  "Defaults to `true`. If `true` the playlist will be included in user's public playlists, if `false` it will remain private.\n",
              }),
            ),
          },
          { examples: [{ public: false }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/playlists/:playlist_id/followers',
    describeRoute({
      description: 'Remove the current user as a follower of a playlist.\n',
      operationId: 'unfollow-playlist',
      responses: {
        '200': { description: 'Playlist unfollowed' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: ['playlist-modify-public', 'playlist-modify-private'] }],
      summary: 'Unfollow Playlist\n',
      tags: ['Users', 'Playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:playlist_id/followers/contains',
    describeRoute({
      description:
        'Check to see if one or more Spotify users are following a specified playlist.\n',
      operationId: 'check-if-user-follows-playlist',
      responses: {
        '200': ArrayOfBooleansResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: [] }],
      summary: 'Check if Users Follow Playlist\n',
      tags: ['Users', 'Playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          ids: Type.String({
            description:
              'A comma-separated list of [Spotify User IDs](/documentation/web-api/#spotify-uris-and-ids) ; the ids of the users that you want to check to see if they follow the playlist. Maximum: 5 ids.\n',
            examples: ['jmperezperez,thelinmichael,wizzler'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:playlist_id/images',
    describeRoute({
      description: 'Get the current image associated with a specific playlist.\n',
      operationId: 'get-playlist-cover',
      responses: {
        '200': ArrayOfImagesResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: [] }],
      summary: 'Get Playlist Cover Image\n',
      tags: ['Playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/playlists/:playlist_id/images',
    describeRoute({
      description: 'Replace the image used to represent a specific playlist.\n',
      operationId: 'upload-custom-playlist-cover',
      responses: {
        '200': { description: 'Image uploaded' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [
        { oauth_2_0: ['ugc-image-upload', 'playlist-modify-public', 'playlist-modify-private'] },
      ],
      summary: 'Add Custom Playlist Cover Image\n',
      tags: ['Playlists'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/playlists/:playlist_id/tracks',
    describeRoute({
      description: 'Get full details of the items of a playlist owned by a Spotify user.\n',
      operationId: 'get-playlists-tracks',
      responses: {
        '200': PagingPlaylistTrackObjectResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: ['playlist-read-private'] }],
      summary: 'Get Playlist Items\n',
      tags: ['Playlists', 'Tracks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          market: Type.Optional(
            Type.String({
              description:
                'An [ISO 3166-1 alpha-2 country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2).\n  If a country code is specified, only content that is available in that market will be returned.<br/>\n  If a valid user access token is specified in the request header, the country associated with\n  the user account will take priority over this parameter.<br/>\n  _**Note**: If neither market or user country are provided, the content is considered unavailable for the client._<br/>\n  Users can view the country that is associated with their account in the [account settings](https://www.spotify.com/se/account/overview/).\n',
              examples: ['ES'],
            }),
          ),
          fields: Type.Optional(
            Type.String({
              description:
                'Filters for the query: a comma-separated list of the\nfields to return. If omitted, all fields are returned. For example, to get\njust the total number of items and the request limit:<br/>`fields=total,limit`<br/>A\ndot separator can be used to specify non-reoccurring fields, while parentheses\ncan be used to specify reoccurring fields within objects. For example, to\nget just the added date and user ID of the adder:<br/>`fields=items(added_at,added_by.id)`<br/>Use\nmultiple parentheses to drill down into nested objects, for example:<br/>`fields=items(track(name,href,album(name,href)))`<br/>Fields\ncan be excluded by prefixing them with an exclamation mark, for example:<br/>`fields=items.track.album(!external_urls,images)`\n',
              examples: ['items(added_by.id,track(name,href,album(name,href)))'],
            }),
          ),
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
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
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
          additional_types: Type.Optional(
            Type.String({
              description:
                'A comma-separated list of item types that your client supports besides the default `track` type. Valid types are: `track` and `episode`.<br/>\n_**Note**: This parameter was introduced to allow existing clients to maintain their current behaviour and might be deprecated in the future._<br/>\nIn addition to providing this parameter, make sure that your client properly handles cases of new types in the future by checking against the `type` field of each object.\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/playlists/:playlist_id/tracks',
    describeRoute({
      description:
        "Either reorder or replace items in a playlist depending on the request's parameters.\nTo reorder items, include `range_start`, `insert_before`, `range_length` and `snapshot_id` in the request's body.\nTo replace items, include `uris` as either a query parameter or in the request's body.\nReplacing items in a playlist will overwrite its existing items. This operation can be used for replacing or clearing items in a playlist.\n<br/>\n**Note**: Replace and reorder are mutually exclusive operations which share the same endpoint, but have different parameters.\nThese operations can't be applied together in a single request.\n",
      operationId: 'reorder-or-replace-playlists-tracks',
      responses: {
        '200': PlaylistSnapshotIdResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: ['playlist-modify-public', 'playlist-modify-private'] }],
      summary: 'Update Playlist Items\n',
      tags: ['Playlists', 'Tracks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          uris: Type.Optional(
            Type.String({
              description:
                'A comma-separated list of [Spotify URIs](/documentation/web-api/#spotify-uris-and-ids) to set, can be track or episode URIs. For example: `uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh,spotify:track:1301WleyT98MSxVHPZCA6M,spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be set in one request.\n',
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object(
          {
            insert_before: Type.Optional(
              Type.Integer({
                description:
                  'The position where the items should be inserted.<br/>To reorder the items to the end of the playlist, simply set _insert_before_ to the position after the last item.<br/>Examples:<br/>To reorder the first item to the last position in a playlist with 10 items, set _range_start_ to 0, and _insert_before_ to 10.<br/>To reorder the last item in a playlist with 10 items to the start of the playlist, set _range_start_ to 9, and _insert_before_ to 0.\n',
              }),
            ),
            range_length: Type.Optional(
              Type.Integer({
                description:
                  'The amount of items to be reordered. Defaults to 1 if not set.<br/>The range of items to be reordered begins from the _range_start_ position, and includes the _range_length_ subsequent items.<br/>Example:<br/>To move the items at index 9-10 to the start of the playlist, _range_start_ is set to 9, and _range_length_ is set to 2.\n',
              }),
            ),
            range_start: Type.Optional(
              Type.Integer({ description: 'The position of the first item to be reordered.\n' }),
            ),
            snapshot_id: Type.Optional(
              Type.String({
                description:
                  "The playlist's snapshot ID against which you want to make the changes.\n",
              }),
            ),
            uris: Type.Optional(Type.Array(Type.String())),
          },
          { examples: [{ insert_before: 3, range_length: 2, range_start: 1 }] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/playlists/:playlist_id/tracks',
    describeRoute({
      description: "Add one or more items to a user's playlist.\n",
      operationId: 'add-tracks-to-playlist',
      responses: {
        '201': PlaylistSnapshotIdResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: ['playlist-modify-public', 'playlist-modify-private'] }],
      summary: 'Add Items to Playlist\n',
      tags: ['Playlists', 'Tracks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          position: Type.Optional(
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
          uris: Type.Optional(
            Type.String({
              description:
                'A comma-separated list of [Spotify URIs](/documentation/web-api/#spotify-uris-and-ids) to add, can be track or episode URIs. For example:<br/>`uris=spotify:track:4iV5W9uYEdYUVa79Axb7Rh, spotify:track:1301WleyT98MSxVHPZCA6M, spotify:episode:512ojhOuo1ktJprKbVcKyQ`<br/>A maximum of 100 items can be added in one request. <br/>\n_**Note**: it is likely that passing a large number of item URIs as a query parameter will exceed the maximum length of the request URI. When adding a large number of items, it is recommended to pass them in the request body, see below._\n',
              examples: [
                'spotify:track:4iV5W9uYEdYUVa79Axb7Rh,spotify:track:1301WleyT98MSxVHPZCA6M',
              ],
            }),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          position: Type.Optional(
            Type.Integer({
              description:
                'The position to insert the items, a zero-based index. For example, to insert the items in the first position: `position=0` ; to insert the items in the third position: `position=2`. If omitted, the items will be appended to the playlist. Items are added in the order they appear in the uris array. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M"], "position": 3}`\n',
            }),
          ),
          uris: Type.Optional(
            Type.Array(Type.String(), {
              description:
                'A JSON array of the [Spotify URIs](/documentation/web-api/#spotify-uris-and-ids) to add. For example: `{"uris": ["spotify:track:4iV5W9uYEdYUVa79Axb7Rh","spotify:track:1301WleyT98MSxVHPZCA6M", "spotify:episode:512ojhOuo1ktJprKbVcKyQ"]}`<br/>A maximum of 100 items can be added in one request. _**Note**: if the `uris` parameter is present in the query string, any URIs listed here in the body will be ignored._\n',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/playlists/:playlist_id/tracks',
    describeRoute({
      description: "Remove one or more items from a user's playlist.\n",
      operationId: 'remove-tracks-playlist',
      responses: {
        '200': PlaylistSnapshotIdResponse,
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '429': TooManyRequestsResponse,
      },
      security: [{ oauth_2_0: ['playlist-modify-public', 'playlist-modify-private'] }],
      summary: 'Remove Playlist Items\n',
      tags: ['Playlists', 'Tracks'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          playlist_id: Type.String({
            description:
              'The [Spotify ID](/documentation/web-api/#spotify-uris-and-ids) of the playlist.\n',
            examples: ['3cEYpjA9oz9GiPac4AsH4n'],
          }),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          snapshot_id: Type.Optional(
            Type.String({
              description:
                "The playlist's snapshot ID against which you want to make the changes.\nThe API will validate that the specified items exist and in the specified positions and make the changes,\neven if more recent changes have been made to the playlist.\n",
            }),
          ),
          tracks: Type.Array(
            Type.Object({ uri: Type.Optional(Type.String({ description: 'Spotify URI' })) }),
            {
              description:
                'An array of objects containing [Spotify URIs](https://developer.spotify.com/documentation/web-api/#spotify-uris-and-ids) of the tracks or episodes to remove.\nFor example: `{ "tracks": [{ "uri": "spotify:track:4iV5W9uYEdYUVa79Axb7Rh" },{ "uri": "spotify:track:1301WleyT98MSxVHPZCA6M" }] }`. A maximum of 100 objects can be sent at once.\n',
            },
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
