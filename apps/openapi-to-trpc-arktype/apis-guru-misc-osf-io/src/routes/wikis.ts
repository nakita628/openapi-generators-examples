import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const wikisRouter = t.router({
  getWikisWikiId: t.procedure.input(type({ wiki_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getWikisWikiIdContent: t.procedure.input(type({ wiki_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
