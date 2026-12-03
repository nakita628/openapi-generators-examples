import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  CreatePlaylistDtoSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  PlaylistCreationResultSchema,
} from '../components'

export const playlistsHandler = new Hono()
  .post(
    '/Playlists',
    describeRoute({
      description:
        'For backwards compatibility parameters can be sent via Query or Body, with Query having higher precedence.',
      operationId: 'CreatePlaylist',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PlaylistCreationResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(PlaylistCreationResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(PlaylistCreationResultSchema),
            },
          },
          description: 'Success',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Creates a new playlist.',
      tags: ['Playlists'],
    }),
    validator(
      'query',
      type({
        'name?': type('string | null').describe('The playlist name.'),
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('The item ids.'),
        ),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'mediaType?': type('string | null').describe('The media type.'),
      }),
    ),
    validator('json', CreatePlaylistDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:id/InstantMix',
    describeRoute({
      operationId: 'GetInstantMixFromPlaylist',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Instant playlist returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Creates an instant playlist based on a given song.',
      tags: ['InstantMix'],
    }),
    validator('param', type({ id: type('string.uuid').describe('The item id.') })),
    validator(
      'query',
      type({
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Playlists/:playlistId/Items',
    describeRoute({
      operationId: 'GetPlaylistItems',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(BaseItemDtoQueryResultSchema) },
            'application/json; profile="CamelCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
            'application/json; profile="PascalCase"': {
              schema: resolver(BaseItemDtoQueryResultSchema),
            },
          },
          description: 'Original playlist returned.',
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Playlist not found.' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Gets the original items of a playlist.',
      tags: ['Playlists'],
    }),
    validator('param', type({ playlistId: type('string.uuid').describe('The playlist id.') })),
    validator(
      'query',
      type({
        userId: type('string.uuid').describe('User id.'),
        'startIndex?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe(
              'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
            ),
        ),
        'limit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The maximum number of records to return.'),
        ),
        'fields?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFieldsSchema).array(),
            ),
          )
            .or('null')
            .describe(
              'Optional. Specify additional fields of information to return in the output.',
            ),
        ),
        'enableImages?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include image information in output.'),
        ),
        'enableUserData?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Include user data.'),
        ),
        'imageTypeLimit?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          )
            .or('null')
            .describe('Optional. The max number of images to return, per image type.'),
        ),
        'enableImageTypes?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ImageTypeSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. The image types to include in the output.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Items',
    describeRoute({
      operationId: 'AddToPlaylist',
      responses: {
        '204': { description: 'Items added to playlist.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Adds items to a playlist.',
      tags: ['Playlists'],
    }),
    validator('param', type({ playlistId: type('string.uuid').describe('The playlist id.') })),
    validator(
      'query',
      type({
        'ids?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe('Item id, comma delimited.'),
        ),
        'userId?': type('string.uuid | null').describe('The userId.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Playlists/:playlistId/Items',
    describeRoute({
      operationId: 'RemoveFromPlaylist',
      responses: {
        '204': { description: 'Items removed.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Removes items from a playlist.',
      tags: ['Playlists'],
    }),
    validator('param', type({ playlistId: type('string').describe('The playlist id.') })),
    validator(
      'query',
      type({
        'entryIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string[]'),
          )
            .or('null')
            .describe('The item ids, comma delimited.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Playlists/:playlistId/Items/:itemId/Move/:newIndex',
    describeRoute({
      operationId: 'MoveItem',
      responses: {
        '204': { description: 'Item moved to new index.' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ CustomAuthentication: [] }],
      summary: 'Moves a playlist item.',
      tags: ['Playlists'],
    }),
    validator(
      'param',
      type({
        playlistId: type('string').describe('The playlist id.'),
        itemId: type('string').describe('The item id.'),
        newIndex: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe('The new index.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
