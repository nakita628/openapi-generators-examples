import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ChannelFeaturesSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
} from '../components'

const t = initTRPC.create()

export const ChannelsRouter = t.router({
  getChannels: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'User Id to filter by. Use System.Guid.Empty to not filter by user.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'supportsLatestItems?': type('boolean | null').describe(
          'Optional. Filter by channels that support getting latest items.',
        ),
        'supportsMediaDeletion?': type('boolean | null').describe(
          'Optional. Filter by channels that support media deletion.',
        ),
        'isFavorite?': type('boolean | null').describe(
          'Optional. Filter by channels that are favorite.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsFeatures: t.procedure.output(type(ChannelFeaturesSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getChannelsItemsLatest: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe('Optional. User Id.'),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'filters?': type(type(ItemFilterSchema).array())
          .or('null')
          .describe('Optional. Specify additional filters to apply.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'channelIds?': type('string.uuid[] | null').describe(
          "Optional. Specify one or more channel id's, comma delimited.",
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdFeatures: t.procedure
    .input(type({ channelId: type('string.uuid').describe('Channel id.') }))
    .output(ChannelFeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdItems: t.procedure
    .input(
      type({
        channelId: type('string.uuid').describe('Channel Id.'),
        'folderId?': type('string.uuid | null').describe('Optional. Folder Id.'),
        'userId?': type('string.uuid | null').describe('Optional. User Id.'),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'sortOrder?': type('string | null').describe(
          'Optional. Sort Order - Ascending,Descending.',
        ),
        'filters?': type(type(ItemFilterSchema).array())
          .or('null')
          .describe('Optional. Specify additional filters to apply.'),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
