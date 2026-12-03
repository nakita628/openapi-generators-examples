import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputVerifyHashSchema, OutputBooleanSchema } from '../components'

const t = initTRPC.create()

export const VerifyHashRouter = t.router({
  postVerifyHash: t.procedure
    .input(Schema.toStandardSchemaV1(InputVerifyHashSchema))
    .output(Schema.toStandardSchemaV1(OutputBooleanSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
