import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  PatchRequestSchema,
  ProductCollectionSchema,
  ProductRequestPOSTSchema,
  ProductSchema,
} from '../components'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1CatalogsProducts: t.procedure
    .input(
      type({
        'page_size?': 'number.integer >= 1 & number.integer <= 20',
        'page?': 'number.integer >= 1 & number.integer <= 100000',
        'total_required?': 'boolean',
      }),
    )
    .output(ProductCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1CatalogsProducts: t.procedure
    .input(ProductRequestPOSTSchema)
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1CatalogsProductsProductId: t.procedure
    .input(type({ product_id: 'string' }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchV1CatalogsProductsProductId: t.procedure
    .input(type({ product_id: 'string', body: PatchRequestSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
