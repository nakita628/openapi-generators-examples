import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  ItemFieldsSchema,
  RecommendationDtoSchema,
} from '../components'

const t = initTRPC.create()

export const MoviesRouter = t.router({
  getMoviesItemIdSimilar: t.procedure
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
  getMoviesRecommendations: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'parentId?': 'string.uuid',
        'fields?': type(ItemFieldsSchema).array(),
        'categoryLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'itemLimit?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
      }),
    )
    .output(type(RecommendationDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
