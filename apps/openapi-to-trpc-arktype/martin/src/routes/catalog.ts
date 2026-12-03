import { initTRPC, TRPCError } from '@trpc/server'
import { CatalogSchema } from '../components'

const t = initTRPC.create()

export const catalogRouter = t.router({
  getCatalog: t.procedure.output(CatalogSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
