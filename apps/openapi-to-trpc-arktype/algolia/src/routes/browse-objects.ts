import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BrowseParamsObjectSchema } from '../components'

const t = initTRPC.create()

export const browseObjectsRouter = t.router({
  getBrowseObjects: t.procedure
    .input(type({ indexName: 'string', browseParams: BrowseParamsObjectSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
