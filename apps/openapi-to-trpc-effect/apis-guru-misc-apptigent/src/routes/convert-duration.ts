import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputConvertDurationSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertDurationRouter = t.router({
  postConvertDuration: t.procedure
    .input(Schema.toStandardSchemaV1(InputConvertDurationSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
