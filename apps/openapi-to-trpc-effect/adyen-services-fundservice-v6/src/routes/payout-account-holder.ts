import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PayoutAccountHolderRequestSchema, PayoutAccountHolderResponseSchema } from '../components'

const t = initTRPC.create()

export const payoutAccountHolderRouter = t.router({
  postPayoutAccountHolder: t.procedure
    .input(Schema.toStandardSchemaV1(PayoutAccountHolderRequestSchema))
    .output(Schema.toStandardSchemaV1(PayoutAccountHolderResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
