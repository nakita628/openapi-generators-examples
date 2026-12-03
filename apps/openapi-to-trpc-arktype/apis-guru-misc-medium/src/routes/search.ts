import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const searchRouter = t.router({
  getSearchArticlesQueryQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(type({ 'articles?': 'string[]', 'search_query?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchListsQueryQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(type({ 'lists?': 'string[]', 'search_query?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchPublicationsQueryQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(type({ 'publications?': 'string[]', 'search_query?': 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchTagsQueryQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(type({ 'search_query?': 'string', 'tags?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSearchUsersQueryQuery: t.procedure
    .input(type({ query: 'string' }))
    .output(type({ 'search_query?': 'string', 'users?': 'string[]' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
