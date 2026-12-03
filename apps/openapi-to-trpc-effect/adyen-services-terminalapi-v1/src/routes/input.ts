import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { InputRequestSchema, InputResponseSchema } from '../components'

const t = initTRPC.create()

export const inputRouter = t.router({
  postInput: t.procedure
    .input(Schema.toStandardSchemaV1(InputRequestSchema))
    .output(Schema.toStandardSchemaV1(InputResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
