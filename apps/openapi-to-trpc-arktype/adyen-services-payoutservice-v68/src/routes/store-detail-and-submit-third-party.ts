import { initTRPC, TRPCError } from '@trpc/server'
import {
  StoreDetailAndSubmitRequestSchema,
  StoreDetailAndSubmitResponseSchema,
} from '../components'

const t = initTRPC.create()

export const storeDetailAndSubmitThirdPartyRouter = t.router({
  postStoreDetailAndSubmitThirdParty: t.procedure
    .input(StoreDetailAndSubmitRequestSchema)
    .output(StoreDetailAndSubmitResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
