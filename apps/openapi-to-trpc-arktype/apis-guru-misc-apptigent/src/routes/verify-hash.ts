import { initTRPC, TRPCError } from '@trpc/server'
import { InputVerifyHashSchema, OutputBooleanSchema } from '../components'

const t = initTRPC.create()

export const VerifyHashRouter = t.router({
  postVerifyHash: t.procedure
    .input(InputVerifyHashSchema)
    .output(OutputBooleanSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
