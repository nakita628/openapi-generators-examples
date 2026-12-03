import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BaseItemDtoQueryResultSchema, ImageTypeSchema, ItemFieldsSchema } from '../components'

const t = initTRPC.create()

export const ShowsRouter = t.router({
  getShowsNextUp: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'The user id of the user to get the next up episodes for.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'seriesId?': type('string | null').describe('Optional. Filter by series id.'),
        'parentId?': type('string.uuid | null').describe(
          'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'enableImges?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
        'enableTotalRecordCount?': type('boolean').describe(
          'Whether to enable the total records count. Defaults to true.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsUpcoming: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'The user id of the user to get the upcoming episodes for.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. Specify additional fields of information to return in the output.'),
        'parentId?': type('string.uuid | null').describe(
          'Optional. Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'enableImges?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsItemIdSimilar: t.procedure
    .input(
      type({
        itemId: type('string.uuid').describe('The item id.'),
        'excludeArtistIds?': type('string.uuid[] | null').describe('Exclude artist ids.'),
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe(
            'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsSeriesIdEpisodes: t.procedure
    .input(
      type({
        seriesId: type('string.uuid').describe('The series id.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe(
            'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          ),
        'season?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional filter by season number.'),
        'seasonId?': type('string.uuid | null').describe('Optional. Filter by season id.'),
        'isMissing?': type('boolean | null').describe(
          'Optional. Filter by items that are missing episodes or not.',
        ),
        'adjacentTo?': type('string | null').describe(
          'Optional. Return items that are siblings of a supplied item.',
        ),
        'startItemId?': type('string.uuid | null').describe(
          'Optional. Skip through the list until a given item is found.',
        ),
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'enableImages?': type('boolean | null').describe(
          'Optional, include image information in output.',
        ),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional, the max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
        'sortBy?': type('string | null').describe(
          'Optional. Specify one or more sort orders, comma delimited. Options: Album, AlbumArtist, Artist, Budget, CommunityRating, CriticRating, DateCreated, DatePlayed, PlayCount, PremiereDate, ProductionYear, SortName, Random, Revenue, Runtime.',
        ),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getShowsSeriesIdSeasons: t.procedure
    .input(
      type({
        seriesId: type('string.uuid').describe('The series id.'),
        'userId?': type('string.uuid | null').describe('The user id.'),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe(
            'Optional. Specify additional fields of information to return in the output. This allows multiple, comma delimited. Options: Budget, Chapters, DateCreated, Genres, HomePageUrl, IndexOptions, MediaStreams, Overview, ParentId, Path, People, ProviderIds, PrimaryImageAspectRatio, Revenue, SortName, Studios, Taglines, TrailerUrls.',
          ),
        'isSpecialSeason?': type('boolean | null').describe('Optional. Filter by special season.'),
        'isMissing?': type('boolean | null').describe(
          'Optional. Filter by items that are missing episodes or not.',
        ),
        'adjacentTo?': type('string | null').describe(
          'Optional. Return items that are siblings of a supplied item.',
        ),
        'enableImages?': type('boolean | null').describe(
          'Optional. Include image information in output.',
        ),
        'imageTypeLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The max number of images to return, per image type.'),
        'enableImageTypes?': type(type(ImageTypeSchema).array())
          .or('null')
          .describe('Optional. The image types to include in the output.'),
        'enableUserData?': type('boolean | null').describe('Optional. Include user data.'),
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
