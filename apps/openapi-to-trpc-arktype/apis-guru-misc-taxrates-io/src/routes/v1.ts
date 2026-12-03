import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const v1Router = t.router({
  getV1TaxCountrycode: t.procedure
    .input(
      type({
        'domain?': 'string',
        'country_code?': 'string',
        'filter?': 'string',
        'zip?': 'string',
        'product_codes[]?': 'string',
        'province ?': 'string',
        'date?': 'string',
      }),
    )
    .output(
      type({
        'country_name?': 'string',
        'taxes?': type(
          type({
            'Country?': 'string',
            'Type?': 'string',
            'data_name?': 'string',
            'data_value?': 'string',
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1TaxIp: t.procedure
    .input(
      type({
        'domain?': 'string',
        'ip?': 'string',
        'filter?': 'string',
        'zip?': 'string',
        'product_code?': 'string',
      }),
    )
    .output(
      type(
        type({
          'country_name?': 'string',
          'taxes?': type(
            type({
              'Country?': 'string',
              'Type?': 'string',
              'data_name?': 'string',
              'data_value?': 'string',
            }),
          ).array(),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
