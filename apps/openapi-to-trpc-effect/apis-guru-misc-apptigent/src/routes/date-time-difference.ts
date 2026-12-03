import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputDateTimeDifferenceSchema, OutputDateDifferenceSchema } from '../components'

const t = initTRPC.create()

export const DateTimeDifferenceRouter = t.router({
  postDateTimeDifference: t.procedure
    .input(Schema.toStandardSchemaV1(InputDateTimeDifferenceSchema))
    .output(Schema.toStandardSchemaV1(OutputDateDifferenceSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
