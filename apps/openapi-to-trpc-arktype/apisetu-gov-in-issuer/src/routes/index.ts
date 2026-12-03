import { initTRPC } from '@trpc/server'
import { YourPullDOCRequestAPIPathRouter } from './your-pull-doc-request-api-path'
import { YourPullURIRequestAPIPathRouter } from './your-pull-uri-request-api-path'

const t = initTRPC.create()

export const appRouter = t.router({
  YourPullDOCRequestAPIPath: YourPullDOCRequestAPIPathRouter,
  YourPullURIRequestAPIPath: YourPullURIRequestAPIPathRouter,
})
