import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, SearchResponseSchema } from '../components'

export const carHandler = new Hono()
  .get(
    '/car/dealer/inventory/active',
    describeRoute({
      description: 'Get dealers active inventory',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
          description: 'List of all cars listings matching the search & filter criteria',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Get dealers active inventory',
      tags: ['Car Search'],
    }),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
          ),
        'zip?': 'string',
        'include_lease?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_finance?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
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
        'rows?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'start?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0'),
        'include_non_vin_listings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'msa_code?': 'string',
        'facets?': 'string',
        'range_facets?': 'string',
        'facet_sort?': "'count' | 'index'",
        'stats?': 'string',
        'country?': "'US' | 'CA' | 'us' | 'ca' | 'all' | 'ALL'",
        'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'state?': 'string',
        'city?': 'string',
        'dealer_name?': 'string',
        'dealership_group_name?': 'string',
        'trim_o?': 'string',
        'trim_r?': 'string',
        'dom_active_range?': 'string',
        'dom_180_range?': 'string',
        'exclude_certified?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'fuel_type?': 'string',
        'dealer_type?': "'franchise' | 'independent'",
        'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'photo_links_cached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'stock_no?': 'string',
        'last_seen_range?': 'string',
        'first_seen_range?': 'string',
        'first_seen_at_source_range?': 'string',
        'first_seen_at_mc_range?': 'string',
        'last_seen_days?': 'string',
        'first_seen_days?': 'string',
        'first_seen_at_source_days?': 'string',
        'first_seen_at_mc_days?': 'string',
        'include_relevant_links?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'inventory_count_range?': 'string',
        'in_transit?': "'true' | 'false'",
        'seating_capacity?': 'string',
        'engine_size_range?': 'string',
        'powertrain_type?': 'string',
        'min_photo_links?': 'string',
        'min_photo_links_cached?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/car/recall/:vin',
    describeRoute({
      description: 'Get a particular recall information for a vin',
      operationId: 'getRecallHistory',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchResponseSchema) } },
          description: 'Reacll info for the given vin',
        },
        default: {
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
          description: 'Error',
        },
      },
      summary: 'Recall info by vin',
      tags: ['Recall Search'],
    }),
    validator(
      'param',
      type({
        vin: type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
      }),
    ),
    validator(
      'query',
      type({
        'api_key?': 'string',
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
