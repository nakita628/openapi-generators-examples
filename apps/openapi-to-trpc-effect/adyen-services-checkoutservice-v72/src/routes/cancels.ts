import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StandalonePaymentCancelRequestSchema,
  StandalonePaymentCancelResponseSchema,
} from '../components'

const t = initTRPC.create()

export const cancelsRouter = t.router({
  postCancels: t.procedure
    .input(Schema.toStandardSchemaV1(StandalonePaymentCancelRequestSchema))
    .output(Schema.toStandardSchemaV1(StandalonePaymentCancelResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
