import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BaseItemKindSchema, MediaTypeSchema, SearchHintResultSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearchHints: t.procedure
    .input(
      type({
        'startIndex?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'limit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'userId?': 'string.uuid',
        searchTerm: 'string',
        'includeItemTypes?': type(BaseItemKindSchema).array(),
        'excludeItemTypes?': type(BaseItemKindSchema).array(),
        'mediaTypes?': type(MediaTypeSchema).array(),
        'parentId?': 'string.uuid',
        'isMovie?': 'boolean',
        'isSeries?': 'boolean',
        'isNews?': 'boolean',
        'isKids?': 'boolean',
        'isSports?': 'boolean',
        'includePeople?': 'boolean',
        'includeMedia?': 'boolean',
        'includeGenres?': 'boolean',
        'includeStudios?': 'boolean',
        'includeArtists?': 'boolean',
      }),
    )
    .output(SearchHintResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
