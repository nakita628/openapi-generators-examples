import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ChannelFeaturesSchema,
  ItemFieldsSchema,
  ItemFilterSchema,
  ItemSortBySchema,
  SortOrderSchema,
} from '../components'

const t = initTRPC.create()

export const ChannelsRouter = t.router({
  getChannels: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'supportsLatestItems?': 'boolean',
        'supportsMediaDeletion?': 'boolean',
        'isFavorite?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdFeatures: t.procedure
    .input(type({ channelId: 'string.uuid' }))
    .output(ChannelFeaturesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getChannelsChannelIdItems: t.procedure
    .input(
      type({
        channelId: 'string.uuid',
        'folderId?': 'string.uuid',
        'userId?': 'string.uuid',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'sortOrder?': type(SortOrderSchema).array(),
        'filters?': type(ItemFilterSchema).array(),
        'sortBy?': type(ItemSortBySchema).array(),
        'fields?': type(ItemFieldsSchema).array(),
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
        'userId?': 'string.uuid',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'filters?': type(ItemFilterSchema).array(),
        'fields?': type(ItemFieldsSchema).array(),
        'channelIds?': 'string.uuid[]',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
