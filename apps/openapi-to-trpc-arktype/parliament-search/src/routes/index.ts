import { initTRPC } from '@trpc/server'
import { descriptionRouter } from './description'
import { queryRouter } from './query'
import { queryExtensionRouter } from './query-extension'

const t = initTRPC.create()

export const appRouter = t.router({
  description: descriptionRouter,
  query: queryRouter,
  queryExtension: queryExtensionRouter,
})
