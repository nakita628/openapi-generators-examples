import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputStringComparisonSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const CompareStringsRouter = t.router({
  postCompareStrings: t.procedure
    .input(Schema.toStandardSchemaV1(InputStringComparisonSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
