import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputDateTimeFormatSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const FormatDateTimeRouter = t.router({
  postFormatDateTime: t.procedure
    .input(Schema.toStandardSchemaV1(InputDateTimeFormatSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
