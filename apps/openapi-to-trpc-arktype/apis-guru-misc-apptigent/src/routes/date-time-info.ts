import { initTRPC, TRPCError } from '@trpc/server'
import { InputDateTimeInfoSchema, OutputDateInfoSchema } from '../components'

const t = initTRPC.create()

export const DateTimeInfoRouter = t.router({
  postDateTimeInfo: t.procedure
    .input(InputDateTimeInfoSchema)
    .output(OutputDateInfoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
