import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  VerifyShopperTaxIdentificationRequestSchema,
  VerifyShopperTaxIdentificationResponseSchema,
} from '../components'

const t = initTRPC.create()

export const verifyShopperTaxIdentificationRouter = t.router({
  postVerifyShopperTaxIdentification: t.procedure
    .input(Schema.toStandardSchemaV1(VerifyShopperTaxIdentificationRequestSchema))
    .output(Schema.toStandardSchemaV1(VerifyShopperTaxIdentificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
