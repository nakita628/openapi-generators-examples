import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCurrencyFormatSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const FormatCurrencyRouter = t.router({
  postFormatCurrency: t.procedure
    .input(Schema.toStandardSchemaV1(InputCurrencyFormatSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
