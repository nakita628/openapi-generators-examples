import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputDateTimeInfoSchema, OutputDateInfoSchema } from '../components'

const t = initTRPC.create()

export const DateTimeInfoRouter = t.router({
  postDateTimeInfo: t.procedure
    .input(Schema.toStandardSchemaV1(InputDateTimeInfoSchema))
    .output(Schema.toStandardSchemaV1(OutputDateInfoSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
