import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { PaymentRequest3dSchema, PaymentResultSchema } from '../components'

const t = initTRPC.create()

export const authorise3dRouter = t.router({
  postAuthorise3d: t.procedure
    .input(Schema.toStandardSchemaV1(PaymentRequest3dSchema))
    .output(Schema.toStandardSchemaV1(PaymentResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
