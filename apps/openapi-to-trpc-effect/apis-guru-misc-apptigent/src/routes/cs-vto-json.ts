import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCsvConversionJSONSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const CSVtoJSONRouter = t.router({
  postCSVtoJSON: t.procedure
    .input(Schema.toStandardSchemaV1(InputCsvConversionJSONSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
