import { initTRPC, TRPCError } from '@trpc/server'
import { InputConvertPowerSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertPowerRouter = t.router({
  postConvertPower: t.procedure
    .input(InputConvertPowerSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
