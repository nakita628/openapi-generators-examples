import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputConvertPowerSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertPowerRouter = t.router({
  postConvertPower: t.procedure
    .input(Schema.toStandardSchemaV1(InputConvertPowerSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
