import { initTRPC, TRPCError } from '@trpc/server'
import { CreatePermitRequestSchema, CreatePermitResultSchema } from '../components'

const t = initTRPC.create()

export const createPermitRouter = t.router({
  postCreatePermit: t.procedure
    .input(CreatePermitRequestSchema)
    .output(CreatePermitResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
