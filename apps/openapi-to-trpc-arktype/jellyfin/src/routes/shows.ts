import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ImageTypeSchema,
  ItemFieldsSchema,
  ItemSortBySchema,
} from '../components'

const t = initTRPC.create()

export const ShowsRouter = t.router({
  getShowsItemIdSimilar: t.procedure
    .input(
      type({
        itemId: 'string.uuid',
        'excludeArtistIds?': 'string.uuid[]',
        'userId?': 'string.uuid',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(ItemFieldsSchema).array(),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsSeriesIdEpisodes: t.procedure
    .input(
      type({
        seriesId: 'string.uuid',
        'userId?': 'string.uuid',
        'fields?': type(ItemFieldsSchema).array(),
        'season?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'seasonId?': 'string.uuid',
        'isMissing?': 'boolean',
        'adjacentTo?': 'string.uuid',
        'startItemId?': 'string.uuid',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImages?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'enableUserData?': 'boolean',
        'sortBy?': ItemSortBySchema,
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsSeriesIdSeasons: t.procedure
    .input(
      type({
        seriesId: 'string.uuid',
        'userId?': 'string.uuid',
        'fields?': type(ItemFieldsSchema).array(),
        'isSpecialSeason?': 'boolean',
        'isMissing?': 'boolean',
        'adjacentTo?': 'string.uuid',
        'enableImages?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'enableUserData?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsNextUp: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(ItemFieldsSchema).array(),
        'seriesId?': 'string.uuid',
        'parentId?': 'string.uuid',
        'enableImages?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'enableUserData?': 'boolean',
        'nextUpDateCutoff?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'enableTotalRecordCount?': 'boolean',
        'enableResumable?': 'boolean',
        'enableRewatching?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsUpcoming: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'fields?': type(ItemFieldsSchema).array(),
        'parentId?': 'string.uuid',
        'enableImages?': 'boolean',
        'imageTypeLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'enableImageTypes?': type(ImageTypeSchema).array(),
        'enableUserData?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
