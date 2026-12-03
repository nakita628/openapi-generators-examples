import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CreateAccountHolderRequestSchema, CreateAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const createAccountHolderRouter = t.router({
  postCreateAccountHolder: t.procedure
    .input(Schema.toStandardSchemaV1(CreateAccountHolderRequestSchema))
    .output(Schema.toStandardSchemaV1(CreateAccountHolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
