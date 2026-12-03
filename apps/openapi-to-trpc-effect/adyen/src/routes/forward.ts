import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CheckoutForwardRequestSchema, CheckoutForwardResponseSchema } from '../components'

const t = initTRPC.create()

export const forwardRouter = t.router({
  postForward: t.procedure
    .input(Schema.toStandardSchemaV1(CheckoutForwardRequestSchema))
    .output(Schema.toStandardSchemaV1(CheckoutForwardResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
