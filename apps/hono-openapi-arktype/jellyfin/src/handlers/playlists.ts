import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  CreatePlaylistDtoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  MediaTypeSchema,
  PlaylistCreationResultSchema,
  PlaylistDtoSchema,
  PlaylistUserPermissionsSchema,
  ProblemDetailsSchema,
  UpdatePlaylistDtoSchema,
  UpdatePlaylistUserDtoSchema,
} from '../components'

export const playlistsHandler = new Hono()
  .get(
    '/Playlists/:itemId/InstantMix',
    describeRoute({
      tags: ['InstantMix'],
      summary: 'Creates an instant playlist based on a given playlist.',
      operationId: 'GetInstantMixFromPlaylist',
      responses: {
        '200': {
          description: 'Instant playlist returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Item not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ itemId: 'string.uuid' })),
    validator(
      'query',
      type({
        'userId?': 'string.uuid',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists',
    describeRoute({
      tags: ['Playlist'],
      summary: 'Creates a new playlist.',
      description:
        'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.\nQuery parameters are obsolete.',
      operationId: 'CreatePlaylist',
      responses: {
        '200': {
          description: 'Playlist created.',
          content: {
            'application/json': { schema: resolver(PlaylistCreationResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(PlaylistCreationResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(PlaylistCreationResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'query',
      type({
        'name?': 'string',
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'userId?': 'string.uuid',
        'mediaType?': MediaTypeSchema,
      }),
    ),
    validator('json', CreatePlaylistDtoSchema.describe('Create new playlist dto.')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId',
    describeRoute({
      tags: ['Playlist'],
      summary: 'Get a playlist.',
      operationId: 'GetPlaylist',
      responses: {
        '200': {
          description: 'The playlist.',
          content: {
            'application/json': { schema: resolver(PlaylistDtoSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(PlaylistDtoSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(PlaylistDtoSchema) },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': {
          description: 'Playlist not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ playlistId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId',
    describeRoute({
      tags: ['Playlist'],
      summary: 'Updates a playlist.',
      operationId: 'UpdatePlaylist',
      responses: {
        '204': { description: 'Playlist updated.' },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Access forbidden.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'Playlist not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ playlistId: 'string.uuid' })),
    validator(
      'json',
      UpdatePlaylistDtoSchema.describe(
        'Update existing playlist dto. Fields set to `null` will not be updated and keep their current values.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId/Items',
    describeRoute({
      tags: ['Playlist'],
      summary: 'Gets the original items of a playlist.',
      operationId: 'GetPlaylistItems',
      responses: {
        '200': {
          description: 'Original playlist returned.',
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'Playlist not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ playlistId: 'string.uuid' })),
    validator(
      'query',
      type({
        'userId?': 'string.uuid',
        'startIndex?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ItemFieldsSchema).array(),
        ),
        'enableImages?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'enableUserData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'imageTypeLimit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ImageTypeSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Items',
    describeRoute({
      tags: ['Playlist'],
      summary: 'Adds items to a playlist.',
      operationId: 'AddItemToPlaylist',
      responses: {
        '204': { description: 'Items added to playlist.' },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Access forbidden.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'Playlist not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ playlistId: 'string.uuid' })),
    validator(
      'query',
      type({
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string.uuid[]'),
        'position?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'userId?': 'string.uuid',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Playlists/:playlistId/Items',
    describeRoute({
      tags: ['Playlist'],
      summary: 'Removes items from a playlist.',
      operationId: 'RemoveItemFromPlaylist',
      responses: {
        '204': { description: 'Items removed.' },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Access forbidden.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'Playlist not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ playlistId: 'string' })),
    validator(
      'query',
      type({
        'entryIds?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Items/:itemId/Move/:newIndex',
    describeRoute({
      tags: ['Playlist'],
      summary: 'Moves a playlist item.',
      operationId: 'MoveItem',
      responses: {
        '204': { description: 'Item moved to new index.' },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Access forbidden.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'Playlist not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator(
      'param',
      type({
        playlistId: 'string',
        itemId: 'string',
        newIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId/Users',
    describeRoute({
      tags: ['Playlist'],
      summary: "Get a playlist's users.",
      operationId: 'GetPlaylistUsers',
      responses: {
        '200': {
          description: 'Found shares.',
          content: {
            'application/json': { schema: resolver(type(PlaylistUserPermissionsSchema).array()) },
            'application/json; profile="CamelCase"': {
              schema: resolver(type(PlaylistUserPermissionsSchema).array()),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(type(PlaylistUserPermissionsSchema).array()),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Access forbidden.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'Playlist not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ playlistId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId/Users/:userId',
    describeRoute({
      tags: ['Playlist'],
      summary: 'Get a playlist user.',
      operationId: 'GetPlaylistUser',
      responses: {
        '200': {
          description: 'User permission found.',
          content: {
            'application/json': { schema: resolver(PlaylistUserPermissionsSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(PlaylistUserPermissionsSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(PlaylistUserPermissionsSchema),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Access forbidden.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'Playlist not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ playlistId: 'string.uuid', userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Users/:userId',
    describeRoute({
      tags: ['Playlist'],
      summary: "Modify a user of a playlist's users.",
      operationId: 'UpdatePlaylistUser',
      responses: {
        '204': { description: "User's permissions modified." },
        '401': { description: 'Unauthorized' },
        '403': {
          description: 'Access forbidden.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'Playlist not found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ playlistId: 'string.uuid', userId: 'string.uuid' })),
    validator(
      'json',
      UpdatePlaylistUserDtoSchema.describe(
        'Update existing playlist user dto. Fields set to `null` will not be updated and keep their current values.',
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Playlists/:playlistId/Users/:userId',
    describeRoute({
      tags: ['Playlist'],
      summary: "Remove a user from a playlist's users.",
      operationId: 'RemoveUserFromPlaylist',
      responses: {
        '204': { description: 'User permissions removed from playlist.' },
        '401': { description: 'Unauthorized access.' },
        '403': {
          description: 'Forbidden',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '404': {
          description: 'No playlist or user permissions found.',
          content: {
            'application/json': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="CamelCase"': { schema: resolver(ProblemDetailsSchema) },
            'application/json; profile="PascalCase"': { schema: resolver(ProblemDetailsSchema) },
          },
        },
        '503': {
          description: 'The server is currently starting or is temporarily not available.',
          headers: {
            'Retry-After': {
              description: 'A hint for when to retry the operation in full seconds.',
              allowEmptyValue: true,
              schema: { type: 'integer', format: 'int32' },
            },
            Message: {
              description: 'A short plain-text reason why the server is not available.',
              allowEmptyValue: true,
              schema: { type: 'string', format: 'text' },
            },
          },
          content: { 'text/html': {} },
        },
      },
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    }),
    validator('param', type({ playlistId: 'string.uuid', userId: 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
