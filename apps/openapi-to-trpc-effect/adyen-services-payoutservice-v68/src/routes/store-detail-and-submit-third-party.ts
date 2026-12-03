import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  StoreDetailAndSubmitRequestSchema,
  StoreDetailAndSubmitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const storeDetailAndSubmitThirdPartyRouter = t.router({
  postStoreDetailAndSubmitThirdParty: t.procedure
    .input(Schema.toStandardSchemaV1(StoreDetailAndSubmitRequestSchema))
    .output(Schema.toStandardSchemaV1(StoreDetailAndSubmitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
