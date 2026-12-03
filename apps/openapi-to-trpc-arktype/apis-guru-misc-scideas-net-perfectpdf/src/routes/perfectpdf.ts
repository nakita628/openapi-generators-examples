import { initTRPC, TRPCError } from '@trpc/server'
import { PerfectpdfApiBodySchema } from '../components'

const t = initTRPC.create()

export const perfectpdfRouter = t.router({
  postPerfectpdfApi: t.procedure.input(PerfectpdfApiBodySchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
