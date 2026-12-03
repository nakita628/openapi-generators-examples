import { initTRPC, TRPCError } from '@trpc/server'
import { KycResponseSchema } from '../components'

const t = initTRPC.create()

export const kycRouter = t.router({
  getKyc: t.procedure.output(KycResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
