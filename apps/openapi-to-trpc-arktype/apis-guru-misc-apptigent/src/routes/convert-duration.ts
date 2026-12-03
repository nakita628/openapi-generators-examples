import { initTRPC, TRPCError } from '@trpc/server'
import { InputConvertDurationSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertDurationRouter = t.router({
  postConvertDuration: t.procedure
    .input(InputConvertDurationSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
