import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GetAccountHolderRequestSchema, GetAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const getAccountHolderRouter = t.router({
  postGetAccountHolder: t.procedure
    .input(Schema.toStandardSchemaV1(GetAccountHolderRequestSchema))
    .output(Schema.toStandardSchemaV1(GetAccountHolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
