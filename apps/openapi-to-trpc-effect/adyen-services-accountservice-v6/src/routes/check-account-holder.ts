import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { GenericResponseSchema, PerformVerificationRequestSchema } from '../components'

const t = initTRPC.create()

export const checkAccountHolderRouter = t.router({
  postCheckAccountHolder: t.procedure
    .input(Schema.toStandardSchemaV1(PerformVerificationRequestSchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
