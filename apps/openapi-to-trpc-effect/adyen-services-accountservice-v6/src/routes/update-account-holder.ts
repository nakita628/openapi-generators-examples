import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { UpdateAccountHolderRequestSchema, UpdateAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const updateAccountHolderRouter = t.router({
  postUpdateAccountHolder: t.procedure
    .input(Schema.toStandardSchemaV1(UpdateAccountHolderRequestSchema))
    .output(Schema.toStandardSchemaV1(UpdateAccountHolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
