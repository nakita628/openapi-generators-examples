import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputJsonConversionCSVSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const JSONtoCSVRouter = t.router({
  postJSONtoCSV: t.procedure
    .input(Schema.toStandardSchemaV1(InputJsonConversionCSVSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
