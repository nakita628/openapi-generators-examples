import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAccountRequestSchema, UpdateAccountResponseSchema } from '../components'

const t = initTRPC.create()

export const updateAccountRouter = t.router({
  postUpdateAccount: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAccountRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAccountResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
