import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import { ValidateShopperIdRequestSchema, ValidateShopperIdResponseSchema } from '../components'

const t = initTRPC.create()

export const validateShopperIdRouter = t.router({
  postValidateShopperId: t.procedure
    .input(Schema.toStandardSchemaV1(ValidateShopperIdRequestSchema))
    .output(Schema.toStandardSchemaV1(ValidateShopperIdResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
