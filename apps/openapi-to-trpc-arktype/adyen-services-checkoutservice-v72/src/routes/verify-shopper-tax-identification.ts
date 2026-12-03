import { initTRPC, TRPCError } from '@trpc/server'
import {
  VerifyShopperTaxIdentificationRequestSchema,
  VerifyShopperTaxIdentificationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const verifyShopperTaxIdentificationRouter = t.router({
  postVerifyShopperTaxIdentification: t.procedure
    .input(VerifyShopperTaxIdentificationRequestSchema)
    .output(VerifyShopperTaxIdentificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
