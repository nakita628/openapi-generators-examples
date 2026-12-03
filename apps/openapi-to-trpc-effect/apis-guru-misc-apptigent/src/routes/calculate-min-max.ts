import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputCalculateMinMaxSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const CalculateMinMaxRouter = t.router({
  postCalculateMinMax: t.procedure
    .input(Schema.toStandardSchemaV1(InputCalculateMinMaxSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
