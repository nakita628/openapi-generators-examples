import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WebLinkSchema } from '../components'

const t = initTRPC.create()

export const sharedItemsWebLinksRouter = t.router({
  getSharedItemsWebLinks: t.procedure
    .input(type({ 'fields?': 'string[]' }))
    .output(WebLinkSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
