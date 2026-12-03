import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CurrencySchema, ProductListSchema, ProductSchema, VatSchema } from '../components'

const t = initTRPC.create()

export const productsRouter = t.router({
  getProducts: t.procedure
    .input(
      type({
        'page?': 'number.integer',
        'per_page?': 'number.integer >= 1 & number.integer <= 100',
      }),
    )
    .output(ProductListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProducts: t.procedure
    .input(ProductSchema)
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProductsId: t.procedure
    .input(type({ id: 'number.integer' }))
    .output(ProductSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProductsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'comment?': 'string',
        currency: CurrencySchema,
        'general_ledger_number?': 'string',
        'general_ledger_taxcode?': 'string',
        name: 'string',
        'net_unit_price?': type('number')
          .atLeast(-3.4028234663852886e38)
          .atMost(3.4028234663852886e38),
        unit: 'string',
        vat: VatSchema,
      }),
    )
    .output(ProductSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProductsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
