import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputConvertTemperatureSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertTemperatureRouter = t.router({
  postConvertTemperature: t.procedure
    .input(Schema.toStandardSchemaV1(InputConvertTemperatureSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
