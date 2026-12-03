import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputDateTimeConversionSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const WorldTimeRouter = t.router({
  postWorldTime: t.procedure
    .input(Schema.toStandardSchemaV1(InputDateTimeConversionSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
