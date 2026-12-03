import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputConvertEnergySchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertEnergyRouter = t.router({
  postConvertEnergy: t.procedure
    .input(Schema.toStandardSchemaV1(InputConvertEnergySchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
