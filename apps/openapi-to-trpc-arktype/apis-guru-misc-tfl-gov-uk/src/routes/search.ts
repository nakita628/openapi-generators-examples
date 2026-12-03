import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { TflApiPresentationEntitiesSearchResponseSchema } from '../components'

const t = initTRPC.create()

export const SearchRouter = t.router({
  getSearch: t.procedure
    .input(type({ query: 'string' }))
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchBusSchedules: t.procedure
    .input(type({ query: 'string' }))
    .output(TflApiPresentationEntitiesSearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchMetaCategories: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchMetaSearchProviders: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSearchMetaSorts: t.procedure.output(type('string[]')).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
