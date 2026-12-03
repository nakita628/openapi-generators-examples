import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCurrencyConversionSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertCurrencyRouter = t.router({
  postConvertCurrency: t.procedure
    .input(Schema.toStandardSchemaV1(InputCurrencyConversionSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
