import { initTRPC, TRPCError } from '@trpc/server'
import { CalculatediscountsandtaxesBundlesRequestSchema } from '../components'

const t = initTRPC.create()

export const pubRouter = t.router({
  postPubBundles: t.procedure.input(CalculatediscountsandtaxesBundlesRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
