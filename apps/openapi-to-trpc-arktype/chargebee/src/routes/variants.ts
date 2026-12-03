import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { VariantSchema } from '../components'

const t = initTRPC.create()

export const variantsRouter = t.router({
  getVariantsProductVariantId: t.procedure
    .input(type({ 'product-variant-id': 'string' }))
    .output(type({ variant: VariantSchema.describe('Resource object representing variant\n') }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariantsProductVariantId: t.procedure
    .input(type({ 'product-variant-id': 'string' }))
    .output(type({ variant: VariantSchema.describe('Resource object representing variant\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVariantsProductVariantIdDelete: t.procedure
    .input(type({ 'product-variant-id': 'string' }))
    .output(type({ variant: VariantSchema.describe('Resource object representing variant\n') }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
