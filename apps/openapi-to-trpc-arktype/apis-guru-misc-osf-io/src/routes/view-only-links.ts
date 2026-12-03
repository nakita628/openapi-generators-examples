import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const viewOnlyLinksRouter = t.router({
  getViewOnlyLinksLinkId: t.procedure.input(type({ link_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getViewOnlyLinksLinkIdNodes: t.procedure.input(type({ link_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
