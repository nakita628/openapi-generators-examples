import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputConvertAreaSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertAreaRouter = t.router({
  postConvertArea: t.procedure
    .input(Schema.toStandardSchemaV1(InputConvertAreaSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
