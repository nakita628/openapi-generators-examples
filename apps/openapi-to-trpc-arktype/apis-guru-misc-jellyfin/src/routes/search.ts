import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchHintResultSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearchHints: t.procedure
    .input(
      type({
        'startIndex?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe(
          'Optional. The record index to start at. All items with a lower index will be dropped from the results.',
        ),
        'limit?': type(
          'number.integer >= -2147483648 & number.integer <= 2147483647 | null',
        ).describe('Optional. The maximum number of records to return.'),
        'userId?': type('string.uuid | null').describe(
          "Optional. Supply a user id to search within a user's library or omit to search all.",
        ),
        searchTerm: type('string').describe('The search term to filter on.'),
        'includeItemTypes?': type('string[] | null').describe(
          'If specified, only results with the specified item types are returned. This allows multiple, comma delimeted.',
        ),
        'excludeItemTypes?': type('string[] | null').describe(
          'If specified, results with these item types are filtered out. This allows multiple, comma delimeted.',
        ),
        'mediaTypes?': type('string[] | null').describe(
          'If specified, only results with the specified media types are returned. This allows multiple, comma delimeted.',
        ),
        'parentId?': type('string.uuid | null').describe(
          'If specified, only children of the parent are returned.',
        ),
        'isMovie?': type('boolean | null').describe('Optional filter for movies.'),
        'isSeries?': type('boolean | null').describe('Optional filter for series.'),
        'isNews?': type('boolean | null').describe('Optional filter for news.'),
        'isKids?': type('boolean | null').describe('Optional filter for kids.'),
        'isSports?': type('boolean | null').describe('Optional filter for sports.'),
        'includePeople?': type('boolean').describe('Optional filter whether to include people.'),
        'includeMedia?': type('boolean').describe('Optional filter whether to include media.'),
        'includeGenres?': type('boolean').describe('Optional filter whether to include genres.'),
        'includeStudios?': type('boolean').describe('Optional filter whether to include studios.'),
        'includeArtists?': type('boolean').describe('Optional filter whether to include artists.'),
      }),
    )
    .output(SearchHintResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
