import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { CloseStoresRequestSchema, GenericResponseSchema } from '../components'

const t = initTRPC.create()

export const closeStoresRouter = t.router({
  postCloseStores: t.procedure
    .input(Schema.toStandardSchemaV1(CloseStoresRequestSchema))
    .output(Schema.toStandardSchemaV1(GenericResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
