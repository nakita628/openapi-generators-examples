import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputConvertAngleSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertAngleRouter = t.router({
  postConvertAngle: t.procedure
    .input(Schema.toStandardSchemaV1(InputConvertAngleSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
