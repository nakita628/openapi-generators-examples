import { initTRPC, TRPCError } from '@trpc/server'
import { ListFailedIPNsSchema } from '../components'

const t = initTRPC.create()

export const listFailedIPNsRouter = t.router({
  postListFailedIPNs: t.procedure.output(ListFailedIPNsSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
