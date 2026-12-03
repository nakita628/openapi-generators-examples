import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { StoreDetailRequestSchema, StoreDetailResponseSchema } from '../components'

const t = initTRPC.create()

export const storeDetailRouter = t.router({
  postStoreDetail: t.procedure
    .input(Schema.toStandardSchemaV1(StoreDetailRequestSchema))
    .output(Schema.toStandardSchemaV1(StoreDetailResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
