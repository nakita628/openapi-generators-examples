import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { DeletePayoutMethodRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const deletePayoutMethodsRouter = t.router({
  postDeletePayoutMethods: t.procedure
    .input(Schema.toStandardSchemaV1(DeletePayoutMethodRequestSchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
