import { initTRPC, TRPCError } from '@trpc/server'
import { InputCalculatePowerSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CalculatePowerRouter = t.router({
  postCalculatePower: t.procedure
    .input(InputCalculatePowerSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
