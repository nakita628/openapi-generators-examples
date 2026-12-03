import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v3Router = t.router({
  getV3TaxRates: t.procedure
    .input(
      type({
        'domain?': 'string',
        'filter?': 'string',
        'cursor?': 'string',
        'Product_code?': 'string',
      }),
    )
    .output(
      type(
        type({
          'id?': 'string',
          'name?': 'string',
          'rates?': type(
            type({
              'data_name?': 'string',
              'data_value?': 'string',
              'product_code?': 'string',
              'type?': 'string',
            }),
          ).array(),
          'state?': 'string',
          'zip?': 'string',
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
