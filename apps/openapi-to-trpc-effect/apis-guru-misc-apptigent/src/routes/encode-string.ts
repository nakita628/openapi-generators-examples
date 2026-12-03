import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputStringSchema, OutputStringSchema } from '../components'

const t = initTRPC.create()

export const EncodeStringRouter = t.router({
  postEncodeString: t.procedure
    .input(Schema.toStandardSchemaV1(InputStringSchema))
    .output(Schema.toStandardSchemaV1(OutputStringSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
