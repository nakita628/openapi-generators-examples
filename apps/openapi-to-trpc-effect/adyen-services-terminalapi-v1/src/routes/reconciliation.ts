import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ReconciliationRequestSchema, ReconciliationResponseSchema } from '../components'

const t = initTRPC.create()

export const reconciliationRouter = t.router({
  postReconciliation: t.procedure
    .input(Schema.toStandardSchemaV1(ReconciliationRequestSchema))
    .output(Schema.toStandardSchemaV1(ReconciliationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
