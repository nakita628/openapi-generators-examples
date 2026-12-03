import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputConvertDistanceSchema, OutputNumberSchema } from '../components'

const t = initTRPC.create()

export const ConvertDistanceRouter = t.router({
  postConvertDistance: t.procedure
    .input(Schema.toStandardSchemaV1(InputConvertDistanceSchema))
    .output(Schema.toStandardSchemaV1(OutputNumberSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
