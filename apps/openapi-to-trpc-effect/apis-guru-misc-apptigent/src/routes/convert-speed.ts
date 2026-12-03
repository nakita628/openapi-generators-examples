import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputConvertSpeedSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertSpeedRouter = t.router({
  postConvertSpeed: t.procedure
    .input(Schema.toStandardSchemaV1(InputConvertSpeedSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
