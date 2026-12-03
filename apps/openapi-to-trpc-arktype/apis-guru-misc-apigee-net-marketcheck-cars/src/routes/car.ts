import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { SearchResponseSchema } from '../components'

const t = initTRPC.create()

export const carRouter = t.router({
  getCarDealerInventoryActive: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'append_api_key?': 'boolean',
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
        'zip?': 'string',
        'include_lease?': 'boolean',
        'include_finance?': 'boolean',
        'lease_term?': 'string',
        'lease_down_payment?': 'string',
        'lease_emp?': 'string',
        'finance_loan_term?': 'string',
        'finance_loan_apr?': 'string',
        'finance_emp?': 'string',
        'finance_down_payment?': 'string',
        'finance_down_payment_per?': 'string',
        'car_type?': "'new' | 'used' | 'certified'",
        'carfax_1_owner?': "'true' | 'false'",
        'carfax_clean_title?': "'true' | 'false'",
        'year_range?': 'string',
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'dealer_id?': 'string',
        'vin?': 'string',
        'source?': 'string',
        'body_type?': 'string',
        'body_subtype?': 'string',
        'vehicle_type?': 'string',
        'vins?': 'string',
        'taxonomy_vins?': 'string',
        'mm?': 'string',
        'ymm?': 'string',
        'ymmt?': 'string',
        'match?': 'string',
        'cylinders?': 'string',
        'transmission?': 'string',
        'doors?': 'string',
        'drivetrain?': 'string',
        'exterior_color?': 'string',
        'interior_color?': 'string',
        'base_exterior_color?': 'string',
        'base_interior_color?': 'string',
        'engine?': 'string',
        'engine_size?': 'string',
        'engine_aspiration?': 'string',
        'engine_block?': 'string',
        'highway_mpg_range?': 'string',
        'city_mpg_range?': 'string',
        'miles_range?': 'string',
        'price_range?': 'string',
        'msrp_range?': 'string',
        'dom_range?': 'string',
        'sort_by?': 'string',
        'sort_order?': "'asc' | 'desc' | 'ASC' | 'DESC'",
        'rows?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'start?':
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0',
        'include_non_vin_listings?': 'boolean',
        'msa_code?': 'string',
        'facets?': 'string',
        'range_facets?': 'string',
        'facet_sort?': "'count' | 'index'",
        'stats?': 'string',
        'country?': "'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'",
        'plot?': 'boolean',
        'nodedup?': 'boolean',
        'dedup?': 'boolean',
        'owned?': 'boolean',
        'state?': 'string',
        'city?': 'string',
        'dealer_name?': 'string',
        'dealership_group_name?': 'string',
        'trim_o?': 'string',
        'trim_r?': 'string',
        'dom_active_range?': 'string',
        'dom_180_range?': 'string',
        'exclude_certified?': 'boolean',
        'fuel_type?': 'string',
        'dealer_type?': "'franchise' | 'independent'",
        'photo_links?': 'boolean',
        'photo_links_cached?': 'boolean',
        'stock_no?': 'string',
        'last_seen_range?': 'string',
        'first_seen_range?': 'string',
        'first_seen_at_source_range?': 'string',
        'first_seen_at_mc_range?': 'string',
        'last_seen_days?': 'string',
        'first_seen_days?': 'string',
        'first_seen_at_source_days?': 'string',
        'first_seen_at_mc_days?': 'string',
        'include_relevant_links?': 'boolean',
        'inventory_count_range?': 'string',
        'in_transit?': "'true' | 'false'",
        'seating_capacity?': 'string',
        'engine_size_range?': 'string',
        'powertrain_type?': 'string',
        'min_photo_links?': 'string',
        'min_photo_links_cached?': 'string',
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCarRecallVin: t.procedure
    .input(
      type({
        'api_key?': 'string',
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
        'page?': 'number',
      }),
    )
    .output(SearchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
