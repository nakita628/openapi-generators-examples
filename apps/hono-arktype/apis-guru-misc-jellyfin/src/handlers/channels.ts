import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ItemFieldsSchema, ItemFilterSchema } from '../components'

export const channelsHandler = new Hono()
  .get(
    '/Channels',
    sValidator(
      'query',
      type({
        'userId?': type('string.uuid | null').describe(
          'User Id to filter by. Use System.Guid.Empty to not filter by user.',
        ),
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
        'supportsLatestItems?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by channels that support getting latest items.'),
        ),
        'supportsMediaDeletion?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by channels that support media deletion.'),
        ),
        'isFavorite?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          )
            .or('null')
            .describe('Optional. Filter by channels that are favorite.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/Channels/Features', (c) => { throw new Error('Not implemented') })
  .get(
    '/Channels/Items/Latest',
    sValidator(
      'query',
      type({
        'userId?': type('string.uuid | null').describe('Optional. User Id.'),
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
        'filters?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFilterSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. Specify additional filters to apply.'),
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
        'channelIds?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('string.uuid[]'),
          )
            .or('null')
            .describe("Optional. Specify one or more channel id's, comma delimited."),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Channels/:channelId/Features',
    sValidator('param', type({ channelId: type('string.uuid').describe('Channel id.') })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Channels/:channelId/Items',
    sValidator('param', type({ channelId: type('string.uuid').describe('Channel Id.') })),
    sValidator(
      'query',
      type({
        'folderId?': type('string.uuid | null').describe('Optional. Folder Id.'),
        'userId?': type('string.uuid | null').describe('Optional. User Id.'),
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
        'sortOrder?': type('string | null').describe(
          'Optional. Sort Order - Ascending,Descending.',
        ),
        'filters?': type('unknown').pipe(
          (data) => (data === 'null' ? null : data),
          type(
            type('unknown').pipe(
              (data) => (data === undefined || Array.isArray(data) ? data : [data]),
              type(ItemFilterSchema).array(),
            ),
          )
            .or('null')
            .describe('Optional. Specify additional filters to apply.'),
        ),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
