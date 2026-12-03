import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ItemFieldsSchema,
  RecommendationDtoSchema,
} from '../components'

const t = initTRPC.create()

export const MoviesRouter = t.router({
  getMoviesRecommendations: t.procedure
    .input(
      type({
        'userId?': type('string.uuid | null').describe(
          'Optional. Filter by user id, and attach user data.',
        ),
        'parentId?': type('string.uuid | null').describe(
          'Specify this to localize the search to a specific item or folder. Omit to use the root.',
        ),
        'fields?': type(type(ItemFieldsSchema).array())
          .or('null')
          .describe('Optional. The fields to return.'),
        'categoryLimit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647',
        ).describe('The max number of categories to return.'),
        'itemLimit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
          'The max number of items to return per category.',
        ),
      }),
    )
    .output(type(RecommendationDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMoviesItemIdSimilar: t.procedure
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
})
