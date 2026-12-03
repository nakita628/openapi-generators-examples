import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const bridgeDownloadFileRouter = t.router({
  getBridgeDownloadFile: t.procedure.input(type({ 'whitelabel?': 'boolean' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
