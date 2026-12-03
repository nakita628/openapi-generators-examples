import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CarRankRequestSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/car/active',
    sValidator(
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
        'vin?': 'string',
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
        'source?': 'string',
        'state?': 'string',
        'city?': 'string',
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
        'dealer_id?': 'string',
        'exclude_dealer_ids?': 'string',
        'exclude_sources?': 'string',
        'in_transit?': "'true' | 'false'",
        'seating_capacity?': 'string',
        'powertrain_type?': 'string',
        'price_change?': "'positive' | 'negative'",
        'price_change_range?': 'string',
        'active_inventory_date_range?': 'string',
        'engine_size_range?': 'string',
        'high_value_features?': 'string',
        'min_photo_links?': 'string',
        'min_photo_links_cached?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/car/active/rank',
    sValidator(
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
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'vin?': 'string',
        'body_type?': 'string',
        'body_subtype?': 'string',
        'vehicle_type?': 'string',
        'vins?': 'string',
        'taxonomy_vins?': 'string',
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
        'inventory_type?': "'used' | 'new'",
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('json', CarRankRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/car/active/rank/listings',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'append_api_key?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    sValidator('json', CarRankRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/auction/active',
    sValidator(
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
        'vin?': 'string',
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
        'source?': 'string',
        'dealer_id?': 'string',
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
        'exclude_dealer_ids?': 'string',
        'exclude_sources?': 'string',
        'in_transit?': "'true' | 'false'",
        'title_type?': "'clean' | 'salvage'",
        'seating_capacity?': 'string',
        'engine_size_range?': 'string',
        'min_photo_links?': 'string',
        'min_photo_links_cached?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/auto-complete',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        field: type.enumerated(
          'ymm',
          'mm',
          'make',
          'model',
          'trim',
          'body_type',
          'body_subtype',
          'vehicle_type',
          'transmission',
          'drivetrain',
          'fuel_type',
          'exterior_color',
          'interior_color',
          'engine',
          'engine_size',
          'engine_block',
          'state',
          'city',
        ),
        input: 'string',
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'body_type?': 'string',
        'body_subtype?': 'string',
        'vehicle_type?': 'string',
        'transmission?': 'string',
        'drivetrain?': 'string',
        'fuel_type?': 'string',
        'exterior_color?': 'string',
        'interior_color?': 'string',
        'engine?': 'string',
        'engine_size?': 'string',
        'engine_block?': 'string',
        'state?': 'string',
        'city?': 'string',
        'source?': 'string',
        'dealer_id?': 'string',
        'country?': "'US' | 'CA' | 'us' | 'ca'",
        'car_type?': "'new' | 'used'",
        'include_non_vin_listings?': "'true' | 'false'",
        'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': "'index' | 'count'",
        'seller_type?': 'string',
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
          ),
        'zip?': 'string',
        'inventory_count_range?': 'string',
        'exclude_dealer_ids?': 'string',
        'exclude_sources?': 'string',
        'in_transit?': "'true' | 'false'",
        'facet_min_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/fsbo/active',
    sValidator(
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
        'vin?': 'string',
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
        'source?': 'string',
        'dealer_id?': 'string',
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
        'exclude_dealer_ids?': 'string',
        'exclude_sources?': 'string',
        'exclude_dealer_listings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'in_transit?': "'true' | 'false'",
        'seating_capacity?': 'string',
        'engine_size_range?': 'string',
        'min_photo_links?': 'string',
        'min_photo_links_cached?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/incentive/oem',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'offer_type?': "'lease' | 'finance' | 'cash'",
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'msrp?': 'string',
        'apr?': 'string',
        'monthly?': 'string',
        'monthly_per_thousand?': 'string',
        'down_payment?': 'string',
        'due_at_signing?': 'string',
        'security_deposit?': 'string',
        'disposition_fee?': 'string',
        'acquisition_fee?': 'string',
        'duration?': 'string',
        'dealer_contribution?': 'string',
        'mileage_charge?': 'string',
        'mileage_charge_limit?': 'string',
        'cashback_amount?': 'string',
        'cashback_target_group?': 'string',
        'lease_end_purchase_option?': 'string',
        'net_capitalised_cost?': 'string',
        'gross_capitalised_cost?': 'string',
        'total_monthly_payment?': 'string',
        'zip?': 'string',
        'city?': 'string',
        'state?': 'string',
        'country?': "'US' | 'CA' | 'us' | 'ca'",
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
        'search_text?': 'string',
        'last_seen_range?': 'string',
        'first_seen_range?': 'string',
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
        'facets?': 'string',
        'range_facets?': 'string',
        'facet_sort?': "'count' | 'index'",
        'stats?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/recents',
    sValidator(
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
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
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
        'last_seen_range?': 'string',
        'first_seen_range?': 'string',
        'first_seen_at_source_range?': 'string',
        'first_seen_at_mc_range?': 'string',
        'last_seen_days?': 'string',
        'first_seen_days?': 'string',
        'first_seen_at_source_days?': 'string',
        'first_seen_at_mc_days?': 'string',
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
        'msa_code?': 'string',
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
        'sold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_relevant_links?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'expired?': "'true' | 'false'",
        'exclude_dealer_ids?': 'string',
        'exclude_sources?': 'string',
        'in_transit?': "'true' | 'false'",
        'seating_capacity?': 'string',
        'active_inventory_date_range?': 'string',
        'engine_size_range?': 'string',
        'price_change_range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/uk/active',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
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
        'postal_code?': 'string',
        'zip?': 'string',
        'car_type?': "'new' | 'used'",
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'year_range?': 'string',
        'make?': 'string',
        'model?': 'string',
        'variant?': 'string',
        'trim?': 'string',
        'vin?': 'string',
        'body_type?': 'string',
        'ymmt?': 'string',
        'transmission?': 'string',
        'doors?': 'string',
        'drivetrain?': 'string',
        'exterior_color?': 'string',
        'interior_color?': 'string',
        'engine?': 'string',
        'miles_range?': 'string',
        'price_range?': 'string',
        'msrp_range?': 'string',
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
        'msa_code?': 'string',
        'facets?': 'string',
        'range_facets?': 'string',
        'facet_sort?': "'count' | 'index'",
        'stats?': 'string',
        'country?': "'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
        'plot?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'nodedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'dedup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'county?': 'string',
        'state?': 'string',
        'city?': 'string',
        'fuel_type?': 'string',
        'stock_no?': 'string',
        'dom_range?': 'string',
        'dom_active_range?': 'string',
        'dom_180_range?': 'string',
        'last_seen_range?': 'string',
        'first_seen_range?': 'string',
        'first_seen_at_source_range?': 'string',
        'first_seen_at_mc_range?': 'string',
        'last_seen_days?': 'string',
        'first_seen_days?': 'string',
        'first_seen_at_source_days?': 'string',
        'first_seen_at_mc_days?': 'string',
        'co2_emissions?': 'string',
        'insurance_group?': 'string',
        'vehicle_registration_mark?': 'string',
        'vehicle_registration_date_range?': 'string',
        'num_owners?': 'string',
        'inventory_count_range?': 'string',
        'source?': 'string',
        'dealer_id?': 'string',
        'exclude_sources?': 'string',
        'exclude_dealer_ids?': 'string',
        'in_transit?': "'true' | 'false'",
        'include_non_vin_listings?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'cylinders?': 'string',
        'photo_links?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'photo_links_cached?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'base_exterior_color?': 'string',
        'base_interior_color?': 'string',
        'write_off_category?': 'string',
        'exclude_write_off_category?': 'string',
        'fca_status?': 'string',
        'seating_capacity?': 'string',
        'vrm?': 'string',
        'powertrain_type?': 'string',
        'client_filters?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'boost?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true | false'),
        'car_location_seller_name?': 'string',
        'car_location_street?': 'string',
        'car_location_city?': 'string',
        'car_location_county?': 'string',
        'car_location_zip?': 'string',
        'car_location_latitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'car_location_longitude?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'price_change?': "'positive' | 'negative'",
        'price_change_range?': 'string',
        'active_inventory_date_range?': 'string',
        'engine_size?': 'string',
        'engine_size_range?': 'string',
        'uvc_id?': 'string',
        'highway_mpg_range?': 'string',
        'city_mpg_range?': 'string',
        'combined_mpg_range?': 'string',
        'owned?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'min_photo_links?': 'string',
        'min_photo_links_cached?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/uk/recents',
    sValidator(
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
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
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
        'combined_mpg_range?': 'string',
        'miles_range?': 'string',
        'price_range?': 'string',
        'msrp_range?': 'string',
        'dom_range?': 'string',
        'last_seen_range?': 'string',
        'first_seen_range?': 'string',
        'first_seen_at_source_range?': 'string',
        'first_seen_at_mc_range?': 'string',
        'last_seen_days?': 'string',
        'first_seen_days?': 'string',
        'first_seen_at_source_days?': 'string',
        'first_seen_at_mc_days?': 'string',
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
        'facets?': 'string',
        'range_facets?': 'string',
        'facet_sort?': "'count' | 'index'",
        'stats?': 'string',
        'country?': "'uk' | 'england' | 'scotland' | 'northan ireland' | 'wales'",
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
        'msa_code?': 'string',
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
        'sold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'include_relevant_links?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'expired?': "'true' | 'false'",
        'exclude_dealer_ids?': 'string',
        'exclude_sources?': 'string',
        'in_transit?': "'true' | 'false'",
        'seating_capacity?': 'string',
        'insurance_group?': 'string',
        'vrm?': 'string',
        'num_owners?': 'string',
        'variant?': 'string',
        'postal_code?': 'string',
        'write_off_category?': 'string',
        'fca_status?': 'string',
        'active_inventory_date_range?': 'string',
        'engine_size_range?': 'string',
        'price_change_range?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/heavy-equipment/active',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'price_range?': 'string',
        'miles_range?': 'string',
        'msrp_range?': 'string',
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
        'search_text?': 'string',
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'vin?': 'string',
        'inventory_type?': "'used' | 'new'",
        'stock_no?': 'string',
        'source?': 'string',
        'dealer_name?': 'string',
        'dealer_id?': 'string',
        'exterior_color?': 'string',
        'interior_color?': 'string',
        'engine?': 'string',
        'fuel_type?': 'string',
        'transmission?': 'string',
        'drivetrain?': 'string',
        'body_type?': 'string',
        'category?': 'string',
        'sub_category?': 'string',
        'hours_used_range?': 'string',
        'state?': 'string',
        'city?': 'string',
        'zip?': 'string',
        'msa_code?': 'string',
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
        'facets?': 'string',
        'range_facets?': 'string',
        'facet_sort?': "'count' | 'index'",
        'stats?': 'string',
        'last_seen_range?': 'string',
        'first_seen_range?': 'string',
        'last_seen_days?': 'string',
        'first_seen_days?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/heavy-equipment/auto-complete',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        field:
          "'make' | 'model' | 'trim' | 'body_type' | 'transmission' | 'drivetrain' | 'fuel_type' | 'exterior_color' | 'interior_color' | 'engine' | 'category' | 'sub_category' | 'state' | 'city'",
        input: 'string',
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'body_type?': 'string',
        'vehicle_type?': 'string',
        'transmission?': 'string',
        'drivetrain?': 'string',
        'fuel_type?': 'string',
        'color?': 'string',
        'engine?': 'string',
        'state?': 'string',
        'city?': 'string',
        'inventory_type?': "'used' | 'new'",
        'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': "'index' | 'count'",
        'seller_type?': 'string',
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
          ),
        'zip?': 'string',
        'facet_min_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/motorcycle/active',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'price_range?': 'string',
        'miles_range?': 'string',
        'msrp_range?': 'string',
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
        'search_text?': 'string',
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'vin?': 'string',
        'taxonomy_vin?': 'string',
        'inventory_type?': "'used' | 'new'",
        'stock_no?': 'string',
        'source?': 'string',
        'dealer_id?': 'string',
        'color?': 'string',
        'body_type?': 'string',
        'vehicle_type?': 'string',
        'cylinders?': 'string',
        'drivetrain?': 'string',
        'engine?': 'string',
        'fuel_type?': 'string',
        'transmission?': 'string',
        'state?': 'string',
        'city?': 'string',
        'zip?': 'string',
        'msa_code?': 'string',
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
        'facets?': 'string',
        'range_facets?': 'string',
        'facet_sort?': "'count' | 'index'",
        'stats?': 'string',
        'last_seen_range?': 'string',
        'first_seen_range?': 'string',
        'last_seen_days?': 'string',
        'first_seen_days?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/motorcycle/auto-complete',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        field:
          "'make' | 'model' | 'trim' | 'body_type' | 'vehicle_type' | 'transmission' | 'drivetrain' | 'fuel_type' | 'color' | 'engine' | 'state' | 'city'",
        input: 'string',
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'body_type?': 'string',
        'vehicle_type?': 'string',
        'transmission?': 'string',
        'drivetrain?': 'string',
        'fuel_type?': 'string',
        'color?': 'string',
        'engine?': 'string',
        'state?': 'string',
        'city?': 'string',
        'inventory_type?': "'used' | 'new'",
        'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': "'index' | 'count'",
        'seller_type?': 'string',
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
          ),
        'zip?': 'string',
        'facet_min_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/active',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'price_range?': 'string',
        'miles_range?': 'string',
        'msrp_range?': 'string',
        'year_range?': 'string',
        'search_text?': 'string',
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
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'model_o?': 'string',
        'vin?': 'string',
        'inventory_type?': "'used' | 'new'",
        'stock_no?': 'string',
        'source?': 'string',
        'dealer_name?': 'string',
        'dealer_id?': 'string',
        'exterior_color?': 'string',
        'interior_color?': 'string',
        'engine?': 'string',
        'fuel_type?': 'string',
        'transmission?': 'string',
        'class?': 'string',
        'state?': 'string',
        'city?': 'string',
        'zip?': 'string',
        'msa_code?': 'string',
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
        'facets?': 'string',
        'range_facets?': 'string',
        'facet_sort?': "'count' | 'index'",
        'stats?': 'string',
        'last_seen_range?': 'string',
        'first_seen_range?': 'string',
        'last_seen_days?': 'string',
        'first_seen_days?': 'string',
        'slideouts?': 'string',
        'length_range?': 'string',
        'length?': 'string',
        'base_exterior_color?': 'string',
        'base_interior_color?': 'string',
        'seating_capacity?': 'string',
        'fresh_water_capacity?': 'string',
        'sleeps?': 'string',
        'cylinders?': 'string',
        'number_of_awnings?': 'string',
        'doors?': 'string',
        'gvwr?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/auto-complete',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        field:
          "'make' | 'model' | 'trim' | 'class' | 'transmission' | 'fuel_type' | 'exterior_color' | 'interior_color' | 'engine' | 'state' | 'city'",
        input: 'string',
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'body_type?': 'string',
        'vehicle_type?': 'string',
        'transmission?': 'string',
        'drivetrain?': 'string',
        'fuel_type?': 'string',
        'color?': 'string',
        'engine?': 'string',
        'state?': 'string',
        'city?': 'string',
        'inventory_type?': "'used' | 'new'",
        'ignore_case?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'term_counts?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'sort_by?': "'index' | 'count'",
        'seller_type?': 'string',
        'radius?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to(
            'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 7000',
          ),
        'zip?': 'string',
        'facet_min_count?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/uk/active',
    sValidator(
      'query',
      type({
        'api_key?': 'string',
        'price_range?': 'string',
        'miles_range?': 'string',
        'msrp_range?': 'string',
        'year_range?': 'string',
        'search_text?': 'string',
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
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'vin?': 'string',
        'source?': 'string',
        'dealer_name?': 'string',
        'dealer_id?': 'string',
        'exterior_color?': 'string',
        'interior_color?': 'string',
        'engine_size?': 'string',
        'fuel_type?': 'string',
        'category?': 'string',
        'state?': 'string',
        'city?': 'string',
        'county?': 'string',
        'postal_code?': 'string',
        'zip?': 'string',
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
        'facets?': 'string',
        'range_facets?': 'string',
        'facet_sort?': "'count' | 'index'",
        'stats?': 'string',
        'last_seen_range?': 'string',
        'first_seen_range?': 'string',
        'last_seen_days?': 'string',
        'first_seen_days?': 'string',
        'base_exterior_color?': 'string',
        'base_interior_color?': 'string',
        'seating_capacity?': 'string',
        'cylinders?': 'string',
        'doors?': 'string',
        'mtplm?': 'string',
        'sub_category?': 'string',
        'availability_status?': 'string',
        'berths?': 'string',
        'inventory_type?': "'used' | 'new'",
        'width_range?': 'string',
        'exterior_length_range?': 'string',
        'interior_length_range?': 'string',
        'drive_type?': 'string',
        'steering?': 'string',
        'chassis?': 'string',
        'transmission?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
