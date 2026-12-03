import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CarRankRequestSchema } from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/car/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          zip: Schema.optionalKey(Schema.String),
          include_lease: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_finance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          lease_term: Schema.optionalKey(Schema.String),
          lease_down_payment: Schema.optionalKey(Schema.String),
          lease_emp: Schema.optionalKey(Schema.String),
          finance_loan_term: Schema.optionalKey(Schema.String),
          finance_loan_apr: Schema.optionalKey(Schema.String),
          finance_emp: Schema.optionalKey(Schema.String),
          finance_down_payment: Schema.optionalKey(Schema.String),
          finance_down_payment_per: Schema.optionalKey(Schema.String),
          car_type: Schema.optionalKey(Schema.Literals(['new', 'used', 'certified'])),
          carfax_1_owner: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          carfax_clean_title: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          year_range: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          vins: Schema.optionalKey(Schema.String),
          taxonomy_vins: Schema.optionalKey(Schema.String),
          mm: Schema.optionalKey(Schema.String),
          ymm: Schema.optionalKey(Schema.String),
          ymmt: Schema.optionalKey(Schema.String),
          match: Schema.optionalKey(Schema.String),
          cylinders: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          doors: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          base_exterior_color: Schema.optionalKey(Schema.String),
          base_interior_color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_aspiration: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
          highway_mpg_range: Schema.optionalKey(Schema.String),
          city_mpg_range: Schema.optionalKey(Schema.String),
          miles_range: Schema.optionalKey(Schema.String),
          price_range: Schema.optionalKey(Schema.String),
          msrp_range: Schema.optionalKey(Schema.String),
          dom_range: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          include_non_vin_listings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          msa_code: Schema.optionalKey(Schema.String),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'us', 'ca', 'all', 'ALL']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('US')),
          ),
          plot: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          nodedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          owned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          source: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          trim_o: Schema.optionalKey(Schema.String),
          trim_r: Schema.optionalKey(Schema.String),
          dom_active_range: Schema.optionalKey(Schema.String),
          dom_180_range: Schema.optionalKey(Schema.String),
          exclude_certified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fuel_type: Schema.optionalKey(Schema.String),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          photo_links: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          photo_links_cached: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stock_no: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          first_seen_at_source_range: Schema.optionalKey(Schema.String),
          first_seen_at_mc_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
          first_seen_at_source_days: Schema.optionalKey(Schema.String),
          first_seen_at_mc_days: Schema.optionalKey(Schema.String),
          include_relevant_links: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          inventory_count_range: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          exclude_dealer_ids: Schema.optionalKey(Schema.String),
          exclude_sources: Schema.optionalKey(Schema.String),
          in_transit: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          seating_capacity: Schema.optionalKey(Schema.String),
          powertrain_type: Schema.optionalKey(Schema.String),
          price_change: Schema.optionalKey(Schema.Literals(['positive', 'negative'])),
          price_change_range: Schema.optionalKey(Schema.String),
          active_inventory_date_range: Schema.optionalKey(Schema.String),
          engine_size_range: Schema.optionalKey(Schema.String),
          high_value_features: Schema.optionalKey(Schema.String),
          min_photo_links: Schema.optionalKey(Schema.String),
          min_photo_links_cached: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/car/active/rank',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          zip: Schema.optionalKey(Schema.String),
          include_lease: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_finance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          lease_term: Schema.optionalKey(Schema.String),
          lease_down_payment: Schema.optionalKey(Schema.String),
          lease_emp: Schema.optionalKey(Schema.String),
          finance_loan_term: Schema.optionalKey(Schema.String),
          finance_loan_apr: Schema.optionalKey(Schema.String),
          finance_emp: Schema.optionalKey(Schema.String),
          finance_down_payment: Schema.optionalKey(Schema.String),
          finance_down_payment_per: Schema.optionalKey(Schema.String),
          car_type: Schema.optionalKey(Schema.Literals(['new', 'used', 'certified'])),
          carfax_1_owner: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          carfax_clean_title: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          vins: Schema.optionalKey(Schema.String),
          taxonomy_vins: Schema.optionalKey(Schema.String),
          ymmt: Schema.optionalKey(Schema.String),
          match: Schema.optionalKey(Schema.String),
          cylinders: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          doors: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          base_exterior_color: Schema.optionalKey(Schema.String),
          base_interior_color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_aspiration: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
          highway_mpg_range: Schema.optionalKey(Schema.String),
          city_mpg_range: Schema.optionalKey(Schema.String),
          miles_range: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1-'))),
          price_range: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1-'))),
          msrp_range: Schema.optionalKey(Schema.String),
          dom_range: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          include_non_vin_listings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          msa_code: Schema.optionalKey(Schema.String),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'us', 'ca', 'all', 'ALL']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('US')),
          ),
          plot: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          nodedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          owned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          trim_o: Schema.optionalKey(Schema.String),
          trim_r: Schema.optionalKey(Schema.String),
          dom_active_range: Schema.optionalKey(Schema.String),
          dom_180_range: Schema.optionalKey(Schema.String),
          exclude_certified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fuel_type: Schema.optionalKey(Schema.String),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          photo_links: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          photo_links_cached: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stock_no: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          first_seen_at_source_range: Schema.optionalKey(Schema.String),
          first_seen_at_mc_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
          first_seen_at_source_days: Schema.optionalKey(Schema.String),
          first_seen_at_mc_days: Schema.optionalKey(Schema.String),
          inventory_type: Schema.optionalKey(Schema.Literals(['used', 'new'])),
          page: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CarRankRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/car/active/rank/listings',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CarRankRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/auction/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          zip: Schema.optionalKey(Schema.String),
          include_lease: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_finance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          lease_term: Schema.optionalKey(Schema.String),
          lease_down_payment: Schema.optionalKey(Schema.String),
          lease_emp: Schema.optionalKey(Schema.String),
          finance_loan_term: Schema.optionalKey(Schema.String),
          finance_loan_apr: Schema.optionalKey(Schema.String),
          finance_emp: Schema.optionalKey(Schema.String),
          finance_down_payment: Schema.optionalKey(Schema.String),
          finance_down_payment_per: Schema.optionalKey(Schema.String),
          car_type: Schema.optionalKey(Schema.Literals(['new', 'used', 'certified'])),
          carfax_1_owner: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          carfax_clean_title: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          year_range: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          vins: Schema.optionalKey(Schema.String),
          taxonomy_vins: Schema.optionalKey(Schema.String),
          mm: Schema.optionalKey(Schema.String),
          ymm: Schema.optionalKey(Schema.String),
          ymmt: Schema.optionalKey(Schema.String),
          match: Schema.optionalKey(Schema.String),
          cylinders: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          doors: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          base_exterior_color: Schema.optionalKey(Schema.String),
          base_interior_color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_aspiration: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
          highway_mpg_range: Schema.optionalKey(Schema.String),
          city_mpg_range: Schema.optionalKey(Schema.String),
          miles_range: Schema.optionalKey(Schema.String),
          price_range: Schema.optionalKey(Schema.String),
          msrp_range: Schema.optionalKey(Schema.String),
          dom_range: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          include_non_vin_listings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          msa_code: Schema.optionalKey(Schema.String),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'us', 'ca', 'all', 'ALL']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('US')),
          ),
          plot: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          nodedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          owned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          trim_o: Schema.optionalKey(Schema.String),
          trim_r: Schema.optionalKey(Schema.String),
          dom_active_range: Schema.optionalKey(Schema.String),
          dom_180_range: Schema.optionalKey(Schema.String),
          exclude_certified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fuel_type: Schema.optionalKey(Schema.String),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          photo_links: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          photo_links_cached: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stock_no: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          first_seen_at_source_range: Schema.optionalKey(Schema.String),
          first_seen_at_mc_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
          first_seen_at_source_days: Schema.optionalKey(Schema.String),
          first_seen_at_mc_days: Schema.optionalKey(Schema.String),
          include_relevant_links: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          inventory_count_range: Schema.optionalKey(Schema.String),
          exclude_dealer_ids: Schema.optionalKey(Schema.String),
          exclude_sources: Schema.optionalKey(Schema.String),
          in_transit: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          title_type: Schema.optionalKey(Schema.Literals(['clean', 'salvage'])),
          seating_capacity: Schema.optionalKey(Schema.String),
          engine_size_range: Schema.optionalKey(Schema.String),
          min_photo_links: Schema.optionalKey(Schema.String),
          min_photo_links_cached: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/auto-complete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          field: Schema.Literals([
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
          ]),
          input: Schema.String,
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'us', 'ca']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('US')),
          ),
          car_type: Schema.optionalKey(Schema.Literals(['new', 'used'])),
          include_non_vin_listings: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          ignore_case: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          term_counts: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          sort_by: Schema.Literals(['index', 'count']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('index')),
          ),
          seller_type: Schema.optionalKey(Schema.String),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          zip: Schema.optionalKey(Schema.String),
          inventory_count_range: Schema.optionalKey(Schema.String),
          exclude_dealer_ids: Schema.optionalKey(Schema.String),
          exclude_sources: Schema.optionalKey(Schema.String),
          in_transit: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          facet_min_count: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/fsbo/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          zip: Schema.optionalKey(Schema.String),
          include_lease: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_finance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          lease_term: Schema.optionalKey(Schema.String),
          lease_down_payment: Schema.optionalKey(Schema.String),
          lease_emp: Schema.optionalKey(Schema.String),
          finance_loan_term: Schema.optionalKey(Schema.String),
          finance_loan_apr: Schema.optionalKey(Schema.String),
          finance_emp: Schema.optionalKey(Schema.String),
          finance_down_payment: Schema.optionalKey(Schema.String),
          finance_down_payment_per: Schema.optionalKey(Schema.String),
          car_type: Schema.optionalKey(Schema.Literals(['new', 'used', 'certified'])),
          carfax_1_owner: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          carfax_clean_title: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          year_range: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          vins: Schema.optionalKey(Schema.String),
          taxonomy_vins: Schema.optionalKey(Schema.String),
          mm: Schema.optionalKey(Schema.String),
          ymm: Schema.optionalKey(Schema.String),
          ymmt: Schema.optionalKey(Schema.String),
          match: Schema.optionalKey(Schema.String),
          cylinders: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          doors: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          base_exterior_color: Schema.optionalKey(Schema.String),
          base_interior_color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_aspiration: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
          highway_mpg_range: Schema.optionalKey(Schema.String),
          city_mpg_range: Schema.optionalKey(Schema.String),
          miles_range: Schema.optionalKey(Schema.String),
          price_range: Schema.optionalKey(Schema.String),
          msrp_range: Schema.optionalKey(Schema.String),
          dom_range: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          include_non_vin_listings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          msa_code: Schema.optionalKey(Schema.String),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'us', 'ca', 'all', 'ALL']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('US')),
          ),
          plot: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          nodedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          owned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          trim_o: Schema.optionalKey(Schema.String),
          trim_r: Schema.optionalKey(Schema.String),
          dom_active_range: Schema.optionalKey(Schema.String),
          dom_180_range: Schema.optionalKey(Schema.String),
          exclude_certified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fuel_type: Schema.optionalKey(Schema.String),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          photo_links: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          photo_links_cached: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stock_no: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          first_seen_at_source_range: Schema.optionalKey(Schema.String),
          first_seen_at_mc_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
          first_seen_at_source_days: Schema.optionalKey(Schema.String),
          first_seen_at_mc_days: Schema.optionalKey(Schema.String),
          include_relevant_links: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          inventory_count_range: Schema.optionalKey(Schema.String),
          exclude_dealer_ids: Schema.optionalKey(Schema.String),
          exclude_sources: Schema.optionalKey(Schema.String),
          exclude_dealer_listings: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          in_transit: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          seating_capacity: Schema.optionalKey(Schema.String),
          engine_size_range: Schema.optionalKey(Schema.String),
          min_photo_links: Schema.optionalKey(Schema.String),
          min_photo_links_cached: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/incentive/oem',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          offer_type: Schema.optionalKey(Schema.Literals(['lease', 'finance', 'cash'])),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          msrp: Schema.optionalKey(Schema.String),
          apr: Schema.optionalKey(Schema.String),
          monthly: Schema.optionalKey(Schema.String),
          monthly_per_thousand: Schema.optionalKey(Schema.String),
          down_payment: Schema.optionalKey(Schema.String),
          due_at_signing: Schema.optionalKey(Schema.String),
          security_deposit: Schema.optionalKey(Schema.String),
          disposition_fee: Schema.optionalKey(Schema.String),
          acquisition_fee: Schema.optionalKey(Schema.String),
          duration: Schema.optionalKey(Schema.String),
          dealer_contribution: Schema.optionalKey(Schema.String),
          mileage_charge: Schema.optionalKey(Schema.String),
          mileage_charge_limit: Schema.optionalKey(Schema.String),
          cashback_amount: Schema.optionalKey(Schema.String),
          cashback_target_group: Schema.optionalKey(Schema.String),
          lease_end_purchase_option: Schema.optionalKey(Schema.String),
          net_capitalised_cost: Schema.optionalKey(Schema.String),
          gross_capitalised_cost: Schema.optionalKey(Schema.String),
          total_monthly_payment: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'us', 'ca']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('US')),
          ),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          search_text: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/recents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          zip: Schema.optionalKey(Schema.String),
          include_lease: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_finance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          lease_term: Schema.optionalKey(Schema.String),
          lease_down_payment: Schema.optionalKey(Schema.String),
          lease_emp: Schema.optionalKey(Schema.String),
          finance_loan_term: Schema.optionalKey(Schema.String),
          finance_loan_apr: Schema.optionalKey(Schema.String),
          finance_emp: Schema.optionalKey(Schema.String),
          finance_down_payment: Schema.optionalKey(Schema.String),
          finance_down_payment_per: Schema.optionalKey(Schema.String),
          car_type: Schema.optionalKey(Schema.Literals(['new', 'used', 'certified'])),
          carfax_1_owner: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          carfax_clean_title: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          year_range: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          vins: Schema.optionalKey(Schema.String),
          taxonomy_vins: Schema.optionalKey(Schema.String),
          ymmt: Schema.optionalKey(Schema.String),
          match: Schema.optionalKey(Schema.String),
          cylinders: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          doors: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          base_exterior_color: Schema.optionalKey(Schema.String),
          base_interior_color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_aspiration: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
          highway_mpg_range: Schema.optionalKey(Schema.String),
          city_mpg_range: Schema.optionalKey(Schema.String),
          miles_range: Schema.optionalKey(Schema.String),
          price_range: Schema.optionalKey(Schema.String),
          msrp_range: Schema.optionalKey(Schema.String),
          dom_range: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          first_seen_at_source_range: Schema.optionalKey(Schema.String),
          first_seen_at_mc_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
          first_seen_at_source_days: Schema.optionalKey(Schema.String),
          first_seen_at_mc_days: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          include_non_vin_listings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['US', 'CA', 'us', 'ca', 'all', 'ALL']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('US')),
          ),
          plot: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          nodedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          owned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          msa_code: Schema.optionalKey(Schema.String),
          dealer_name: Schema.optionalKey(Schema.String),
          dealership_group_name: Schema.optionalKey(Schema.String),
          trim_o: Schema.optionalKey(Schema.String),
          trim_r: Schema.optionalKey(Schema.String),
          dom_active_range: Schema.optionalKey(Schema.String),
          dom_180_range: Schema.optionalKey(Schema.String),
          exclude_certified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fuel_type: Schema.optionalKey(Schema.String),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          photo_links: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          photo_links_cached: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stock_no: Schema.optionalKey(Schema.String),
          sold: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_relevant_links: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          expired: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          exclude_dealer_ids: Schema.optionalKey(Schema.String),
          exclude_sources: Schema.optionalKey(Schema.String),
          in_transit: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          seating_capacity: Schema.optionalKey(Schema.String),
          active_inventory_date_range: Schema.optionalKey(Schema.String),
          engine_size_range: Schema.optionalKey(Schema.String),
          price_change_range: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/uk/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          postal_code: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          car_type: Schema.optionalKey(Schema.Literals(['new', 'used'])),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          year_range: Schema.optionalKey(Schema.String),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          variant: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          ymmt: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          doors: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          miles_range: Schema.optionalKey(Schema.String),
          price_range: Schema.optionalKey(Schema.String),
          msrp_range: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          msa_code: Schema.optionalKey(Schema.String),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['uk', 'england', 'scotland', 'northan ireland', 'wales']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('uk')),
          ),
          plot: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          nodedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          county: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          stock_no: Schema.optionalKey(Schema.String),
          dom_range: Schema.optionalKey(Schema.String),
          dom_active_range: Schema.optionalKey(Schema.String),
          dom_180_range: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          first_seen_at_source_range: Schema.optionalKey(Schema.String),
          first_seen_at_mc_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
          first_seen_at_source_days: Schema.optionalKey(Schema.String),
          first_seen_at_mc_days: Schema.optionalKey(Schema.String),
          co2_emissions: Schema.optionalKey(Schema.String),
          insurance_group: Schema.optionalKey(Schema.String),
          vehicle_registration_mark: Schema.optionalKey(Schema.String),
          vehicle_registration_date_range: Schema.optionalKey(Schema.String),
          num_owners: Schema.optionalKey(Schema.String),
          inventory_count_range: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          exclude_sources: Schema.optionalKey(Schema.String),
          exclude_dealer_ids: Schema.optionalKey(Schema.String),
          in_transit: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          include_non_vin_listings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          cylinders: Schema.optionalKey(Schema.String),
          photo_links: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          photo_links_cached: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          base_exterior_color: Schema.optionalKey(Schema.String),
          base_interior_color: Schema.optionalKey(Schema.String),
          write_off_category: Schema.optionalKey(Schema.String),
          exclude_write_off_category: Schema.optionalKey(Schema.String),
          fca_status: Schema.optionalKey(Schema.String),
          seating_capacity: Schema.optionalKey(Schema.String),
          vrm: Schema.optionalKey(Schema.String),
          powertrain_type: Schema.optionalKey(Schema.String),
          client_filters: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([true, false])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          boost: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([true, false])))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          car_location_seller_name: Schema.optionalKey(Schema.String),
          car_location_street: Schema.optionalKey(Schema.String),
          car_location_city: Schema.optionalKey(Schema.String),
          car_location_county: Schema.optionalKey(Schema.String),
          car_location_zip: Schema.optionalKey(Schema.String),
          car_location_latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          car_location_longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          price_change: Schema.optionalKey(Schema.Literals(['positive', 'negative'])),
          price_change_range: Schema.optionalKey(Schema.String),
          active_inventory_date_range: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_size_range: Schema.optionalKey(Schema.String),
          uvc_id: Schema.optionalKey(Schema.String),
          highway_mpg_range: Schema.optionalKey(Schema.String),
          city_mpg_range: Schema.optionalKey(Schema.String),
          combined_mpg_range: Schema.optionalKey(Schema.String),
          owned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          min_photo_links: Schema.optionalKey(Schema.String),
          min_photo_links_cached: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/uk/recents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          append_api_key: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(100),
              ),
          ),
          zip: Schema.optionalKey(Schema.String),
          include_lease: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_finance: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          lease_term: Schema.optionalKey(Schema.String),
          lease_down_payment: Schema.optionalKey(Schema.String),
          lease_emp: Schema.optionalKey(Schema.String),
          finance_loan_term: Schema.optionalKey(Schema.String),
          finance_loan_apr: Schema.optionalKey(Schema.String),
          finance_emp: Schema.optionalKey(Schema.String),
          finance_down_payment: Schema.optionalKey(Schema.String),
          finance_down_payment_per: Schema.optionalKey(Schema.String),
          car_type: Schema.optionalKey(Schema.Literals(['new', 'used', 'certified'])),
          carfax_1_owner: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          carfax_clean_title: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          year_range: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          body_subtype: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          vins: Schema.optionalKey(Schema.String),
          taxonomy_vins: Schema.optionalKey(Schema.String),
          ymmt: Schema.optionalKey(Schema.String),
          match: Schema.optionalKey(Schema.String),
          cylinders: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          doors: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          base_exterior_color: Schema.optionalKey(Schema.String),
          base_interior_color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          engine_aspiration: Schema.optionalKey(Schema.String),
          engine_block: Schema.optionalKey(Schema.String),
          highway_mpg_range: Schema.optionalKey(Schema.String),
          city_mpg_range: Schema.optionalKey(Schema.String),
          combined_mpg_range: Schema.optionalKey(Schema.String),
          miles_range: Schema.optionalKey(Schema.String),
          price_range: Schema.optionalKey(Schema.String),
          msrp_range: Schema.optionalKey(Schema.String),
          dom_range: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          first_seen_at_source_range: Schema.optionalKey(Schema.String),
          first_seen_at_mc_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
          first_seen_at_source_days: Schema.optionalKey(Schema.String),
          first_seen_at_mc_days: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          include_non_vin_listings: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['uk', 'england', 'scotland', 'northan ireland', 'wales']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('uk')),
          ),
          plot: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          nodedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          dedup: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          owned: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          msa_code: Schema.optionalKey(Schema.String),
          dealer_name: Schema.optionalKey(Schema.String),
          dealership_group_name: Schema.optionalKey(Schema.String),
          trim_o: Schema.optionalKey(Schema.String),
          trim_r: Schema.optionalKey(Schema.String),
          dom_active_range: Schema.optionalKey(Schema.String),
          dom_180_range: Schema.optionalKey(Schema.String),
          exclude_certified: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          fuel_type: Schema.optionalKey(Schema.String),
          dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
          photo_links: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          photo_links_cached: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          stock_no: Schema.optionalKey(Schema.String),
          sold: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          include_relevant_links: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          expired: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          exclude_dealer_ids: Schema.optionalKey(Schema.String),
          exclude_sources: Schema.optionalKey(Schema.String),
          in_transit: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          seating_capacity: Schema.optionalKey(Schema.String),
          insurance_group: Schema.optionalKey(Schema.String),
          vrm: Schema.optionalKey(Schema.String),
          num_owners: Schema.optionalKey(Schema.String),
          variant: Schema.optionalKey(Schema.String),
          postal_code: Schema.optionalKey(Schema.String),
          write_off_category: Schema.optionalKey(Schema.String),
          fca_status: Schema.optionalKey(Schema.String),
          active_inventory_date_range: Schema.optionalKey(Schema.String),
          engine_size_range: Schema.optionalKey(Schema.String),
          price_change_range: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/heavy-equipment/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          price_range: Schema.optionalKey(Schema.String),
          miles_range: Schema.optionalKey(Schema.String),
          msrp_range: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          search_text: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          inventory_type: Schema.optionalKey(Schema.Literals(['used', 'new'])),
          stock_no: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          dealer_name: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
          sub_category: Schema.optionalKey(Schema.String),
          hours_used_range: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          msa_code: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/heavy-equipment/auto-complete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          field: Schema.Literals([
            'make',
            'model',
            'trim',
            'body_type',
            'transmission',
            'drivetrain',
            'fuel_type',
            'exterior_color',
            'interior_color',
            'engine',
            'category',
            'sub_category',
            'state',
            'city',
          ]),
          input: Schema.String,
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          inventory_type: Schema.optionalKey(Schema.Literals(['used', 'new'])),
          ignore_case: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          term_counts: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          sort_by: Schema.Literals(['index', 'count']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('index')),
          ),
          seller_type: Schema.optionalKey(Schema.String),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          zip: Schema.optionalKey(Schema.String),
          facet_min_count: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/motorcycle/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          price_range: Schema.optionalKey(Schema.String),
          miles_range: Schema.optionalKey(Schema.String),
          msrp_range: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          search_text: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          taxonomy_vin: Schema.optionalKey(Schema.String),
          inventory_type: Schema.optionalKey(Schema.Literals(['used', 'new'])),
          stock_no: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          cylinders: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          msa_code: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/motorcycle/auto-complete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          field: Schema.Literals([
            'make',
            'model',
            'trim',
            'body_type',
            'vehicle_type',
            'transmission',
            'drivetrain',
            'fuel_type',
            'color',
            'engine',
            'state',
            'city',
          ]),
          input: Schema.String,
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          inventory_type: Schema.optionalKey(Schema.Literals(['used', 'new'])),
          ignore_case: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          term_counts: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          sort_by: Schema.Literals(['index', 'count']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('index')),
          ),
          seller_type: Schema.optionalKey(Schema.String),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          zip: Schema.optionalKey(Schema.String),
          facet_min_count: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          price_range: Schema.optionalKey(Schema.String),
          miles_range: Schema.optionalKey(Schema.String),
          msrp_range: Schema.optionalKey(Schema.String),
          year_range: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          model_o: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          inventory_type: Schema.optionalKey(Schema.Literals(['used', 'new'])),
          stock_no: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          dealer_name: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          class: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          msa_code: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
          slideouts: Schema.optionalKey(Schema.String),
          length_range: Schema.optionalKey(Schema.String),
          length: Schema.optionalKey(Schema.String),
          base_exterior_color: Schema.optionalKey(Schema.String),
          base_interior_color: Schema.optionalKey(Schema.String),
          seating_capacity: Schema.optionalKey(Schema.String),
          fresh_water_capacity: Schema.optionalKey(Schema.String),
          sleeps: Schema.optionalKey(Schema.String),
          cylinders: Schema.optionalKey(Schema.String),
          number_of_awnings: Schema.optionalKey(Schema.String),
          doors: Schema.optionalKey(Schema.String),
          gvwr: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/auto-complete',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          field: Schema.Literals([
            'make',
            'model',
            'trim',
            'class',
            'transmission',
            'fuel_type',
            'exterior_color',
            'interior_color',
            'engine',
            'state',
            'city',
          ]),
          input: Schema.String,
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          body_type: Schema.optionalKey(Schema.String),
          vehicle_type: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
          drivetrain: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          color: Schema.optionalKey(Schema.String),
          engine: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          inventory_type: Schema.optionalKey(Schema.Literals(['used', 'new'])),
          ignore_case: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
          term_counts: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          sort_by: Schema.Literals(['index', 'count']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('index')),
          ),
          seller_type: Schema.optionalKey(Schema.String),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          zip: Schema.optionalKey(Schema.String),
          facet_min_count: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/rv/uk/active',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          price_range: Schema.optionalKey(Schema.String),
          miles_range: Schema.optionalKey(Schema.String),
          msrp_range: Schema.optionalKey(Schema.String),
          year_range: Schema.optionalKey(Schema.String),
          search_text: Schema.optionalKey(Schema.String),
          latitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          longitude: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            ).pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            ),
          ),
          radius: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(
                Schema.isInt32(),
                Schema.isGreaterThanOrEqualTo(0),
                Schema.isLessThanOrEqualTo(7000),
              ),
          ),
          year: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 4, {
                expected: 'a string of at least 4 characters',
              }),
            ),
          ),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
          dealer_name: Schema.optionalKey(Schema.String),
          dealer_id: Schema.optionalKey(Schema.String),
          exterior_color: Schema.optionalKey(Schema.String),
          interior_color: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.String),
          fuel_type: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
          state: Schema.optionalKey(Schema.String),
          city: Schema.optionalKey(Schema.String),
          county: Schema.optionalKey(Schema.String),
          postal_code: Schema.optionalKey(Schema.String),
          zip: Schema.optionalKey(Schema.String),
          sort_by: Schema.optionalKey(Schema.String),
          sort_order: Schema.optionalKey(Schema.Literals(['asc', 'desc', 'ASC', 'DESC'])),
          rows: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          start: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          facets: Schema.optionalKey(Schema.String),
          range_facets: Schema.optionalKey(Schema.String),
          facet_sort: Schema.Literals(['count', 'index']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('count')),
          ),
          stats: Schema.optionalKey(Schema.String),
          last_seen_range: Schema.optionalKey(Schema.String),
          first_seen_range: Schema.optionalKey(Schema.String),
          last_seen_days: Schema.optionalKey(Schema.String),
          first_seen_days: Schema.optionalKey(Schema.String),
          base_exterior_color: Schema.optionalKey(Schema.String),
          base_interior_color: Schema.optionalKey(Schema.String),
          seating_capacity: Schema.optionalKey(Schema.String),
          cylinders: Schema.optionalKey(Schema.String),
          doors: Schema.optionalKey(Schema.String),
          mtplm: Schema.optionalKey(Schema.String),
          sub_category: Schema.optionalKey(Schema.String),
          availability_status: Schema.optionalKey(Schema.String),
          berths: Schema.optionalKey(Schema.String),
          inventory_type: Schema.optionalKey(Schema.Literals(['used', 'new'])),
          width_range: Schema.optionalKey(Schema.String),
          exterior_length_range: Schema.optionalKey(Schema.String),
          interior_length_range: Schema.optionalKey(Schema.String),
          drive_type: Schema.optionalKey(Schema.String),
          steering: Schema.optionalKey(Schema.String),
          chassis: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
