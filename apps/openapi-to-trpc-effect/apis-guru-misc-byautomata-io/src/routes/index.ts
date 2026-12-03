import { initTRPC } from '@trpc/server'
import { contentproSearchRouter } from './contentpro-search'
import { contentproSimilarTextRouter } from './contentpro-similar-text'
import { searchRouter } from './search'
import { similarRouter } from './similar'

const t = initTRPC.create()

export const appRouter = t.router({
  contentproSearch: contentproSearchRouter,
  contentproSimilarText: contentproSimilarTextRouter,
  search: searchRouter,
  similar: similarRouter,
})
