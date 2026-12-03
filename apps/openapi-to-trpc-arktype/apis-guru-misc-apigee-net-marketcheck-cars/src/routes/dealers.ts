import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DealersResponseSchema } from '../components'

const t = initTRPC.create()

export const dealersRouter = t.router({
  getDealersCar: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        'rows?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'country?':
          "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        'dealer_type?': "'franchise' | 'independent'",
        'city?': 'string',
        'state?': 'string',
        'listing_count_range?': 'string',
        'inventory_url?': 'string',
        'zip?': 'string',
        'sort_by?': 'string',
        'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
        'provider?': 'boolean',
        'facets?': 'string',
        'range_facets?': 'string',
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersCarUk: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        'rows?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'country?':
          "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        'dealer_type?': "'franchise' | 'independent'",
        'city?': 'string',
        'county?': 'string',
        'listing_count_range?': 'string',
        'inventory_url?': 'string',
        'postal_code?': 'string',
        'sort_by?': 'string',
        'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
        'provider?': 'boolean',
        'facets?': 'string',
        'range_facets?': 'string',
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersHeavyEquipment: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        'rows?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'country?':
          "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        'dealer_type?': "'franchise' | 'independent'",
        'city?': 'string',
        'state?': 'string',
        'listing_count_range?': 'string',
        'inventory_url?': 'string',
        'zip?': 'string',
        'sort_by?': 'string',
        'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
        'provider?': 'boolean',
        'facets?': 'string',
        'range_facets?': 'string',
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersMotorcycle: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        'rows?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'country?':
          "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        'dealer_type?': "'franchise' | 'independent'",
        'city?': 'string',
        'state?': 'string',
        'listing_count_range?': 'string',
        'inventory_url?': 'string',
        'zip?': 'string',
        'sort_by?': 'string',
        'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
        'provider?': 'boolean',
        'facets?': 'string',
        'range_facets?': 'string',
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersRv: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        'rows?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'country?':
          "'US' | 'CA' | 'us' | 'ca' | 'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        'dealer_type?': "'franchise' | 'independent'",
        'city?': 'string',
        'state?': 'string',
        'listing_count_range?': 'string',
        'inventory_url?': 'string',
        'zip?': 'string',
        'sort_by?': 'string',
        'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
        'provider?': 'boolean',
        'facets?': 'string',
        'range_facets?': 'string',
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
