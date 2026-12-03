import { initTRPC, TRPCError } from '@trpc/server'
import { InputCalculateNumbersSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CalculateSubtractionRouter = t.router({
  postCalculateSubtraction: t.procedure
    .input(InputCalculateNumbersSchema)
    .output(OutputNumberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
