import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCalculateSeriesSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CalculateVarianceRouter = t.router({
  postCalculateVariance: t.procedure
    .input(Schema.toStandardSchemaV1(InputCalculateSeriesSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
