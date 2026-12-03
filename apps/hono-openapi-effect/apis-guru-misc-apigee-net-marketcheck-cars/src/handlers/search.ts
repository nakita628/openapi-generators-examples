import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CarRankRequestSchema,
  CarRankResponseSchema,
  ErrorSchema,
  HeavyEquipmentsSearchResponseSchema,
  MotorcycleSearchResponseSchema,
  RVSearchResponseSchema,
  SearchAutoCompleteResponseSchema,
  SearchResponseSchema,
  UKRVSearchResponseSchema,
  UKSearchResponseSchema,
} from '../components'

export const searchHandler = new Hono()
  .get(
    '/search/car/active',
    describeRoute({
      description:
        'This endpoint is the meat of the API and serves many purposes. This API produces a list of currently active cars from the market for the given search criteria. The API results are limited to allow pagination upto 10000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
          description: 'List of all cars listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets active car listings for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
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
    describeRoute({
      description:
        'Computer rank for car listings based on inputs provided.Weights for ranking parameters can also be provided.',
      operationId: 'searchAndRankCar',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CarRankResponseSchema)),
            },
          },
          description: 'Rank listings based on inputs provided.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Compute relative rank for car listings.',
      tags: ['Rank Car Listings'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CarRankRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/search/car/active/rank/listings',
    describeRoute({
      description:
        'Computer rank for car listings based on inputs provided.Weights for ranking parameters can also be provided.',
      operationId: 'rankCar',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CarRankResponseSchema)),
            },
          },
          description: 'Rank listings based on inputs provided.',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Compute relative rank for car listings.',
      tags: ['Rank Car Listings'],
    }),
    validator(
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
    validator('json', Schema.toStandardSchemaV1(CarRankRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/car/auction/active',
    describeRoute({
      description:
        'This API produces a list of currently active auction cars from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
          description: 'List of all auction cars listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets active auction car listings for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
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
    describeRoute({
      description: 'Auto-complete the inputs of your end users',
      operationId: 'autoComplete',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchAutoCompleteResponseSchema)),
            },
          },
          description: 'Unique terms available in given field for auto completion',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'API for auto-completion of inputs',
      tags: ['Car Search'],
    }),
    validator(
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
    describeRoute({
      description:
        'This API produces a list of currently active FSBO cars from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
          description: 'List of all FSBO cars listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets active private party car listings for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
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
    describeRoute({
      description:
        'This endpoint is the meat of the API and serves many purposes. This API produces a list of currently active oem incentive from the market for the given search criteria. The API results are limited to allow pagination upto 10000 rows. \n The search API facilitates the following use cases - \n1. Search Cars around a given geo-point within a given radius \n2. Search cars for a specific year / make / model or combination of these \n3. Search cars matching multiple year, make, model combinatins in the same search request\n4. Filter results by most car specification attributes\n5. Search for similar cars by VIN or Taxonomy VIN \n6. Filter cars within a given price / miles / days on market (dom) range\n7. Specify a sort order for the results on price / miles / dom / listed date \n8. Search cars for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles/dom for your search',
      operationId: 'oemSearch',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
          description: 'List of all oem incentive listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets oem incentive listings for the given search criteria',
      tags: ['OEM Incentive Search'],
    }),
    validator(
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
    describeRoute({
      description:
        'This API produces a list of recently active (past 90 days) cars from the market for the given search criteria',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
          description: 'List of all cars listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets Recent car listings for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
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
    describeRoute({
      description: 'Search cars for sale in UK',
      operationId: 'search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UKSearchResponseSchema)),
            },
          },
          description: 'List of all cars listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets active car listings in UK for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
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
    describeRoute({
      description:
        'This API produces a list of recently active (past 90 days) cars from the market for the given search criteria',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UKSearchResponseSchema)),
            },
          },
          description: 'List of all cars listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets Recent UK car listings for the given search criteria',
      tags: ['Car Search'],
    }),
    validator(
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
    describeRoute({
      description:
        'This endpoint provides search on heavy equipment inventory. This API produces a list of currently active heavy equipments from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search heavy equipments around a given geo-point within a given radius \n2. Search heavy equipments for a specific year / make / model or combination of these \n3. Search heavy equipments matching multiple year, make, model combinatins in the same search request\n4. Filter results by most heavy equipment specification attributes\n5. Filter heavy equipments within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search heavy equipments for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(HeavyEquipmentsSearchResponseSchema)),
            },
          },
          description: 'List of all heavy equipment listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets active heavy equipment listings for the given search criteria',
      tags: ['Heavy Equipment Search'],
    }),
    validator(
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
    describeRoute({
      description: 'Auto-complete the inputs of your end users',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchAutoCompleteResponseSchema)),
            },
          },
          description: 'Unique terms available in given field for auto completion',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'API for auto-completion of inputs',
      tags: ['Heavy Equipment Search'],
    }),
    validator(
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
    describeRoute({
      description:
        'This endpoint provides search on motorcycle inventory. This API produces a list of currently active motorcycles from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search motorcycles around a given geo-point within a given radius \n2. Search motorcycles for a specific year / make / model or combination of these \n3. Search motorcycles matching multiple year, make, model combinatins in the same search request\n4. Filter results by most motorcycle specification attributes\n5. Search for similar motorcycles by VIN or Taxonomy VIN \n6. Filter motorcycles within a given price / miles range\n7. Specify a sort order for the results on price / miles / listed date \n8. Search motorcycles for a given City / State combination \n9. Get Facets to build the search drill downs \n10. Get Market averages for price/miles for your search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MotorcycleSearchResponseSchema)),
            },
          },
          description: 'List of all motorcycles listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets active motorcycle listings for the given search criteria',
      tags: ['Motorcycle Search'],
    }),
    validator(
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
    describeRoute({
      description: 'Auto-complete the inputs of your end users',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchAutoCompleteResponseSchema)),
            },
          },
          description: 'Unique terms available in given field for auto completion',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'API for auto-completion of inputs',
      tags: ['Motorcycle Search'],
    }),
    validator(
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
    describeRoute({
      description:
        'This endpoint provides search on RV inventory. This API produces a list of currently active RV from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search RV around a given geo-point within a given radius \n2. Search RV for a specific year / make / model or combination of these \n3. Search RV matching multiple year, make, model combinatins in the same search request\n4. Filter results by most RV specification attributes\n5. Filter RV within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search RV for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RVSearchResponseSchema)),
            },
          },
          description: 'List of all RV listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets active RV listings for the given search criteria',
      tags: ['RV Search'],
    }),
    validator(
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
    describeRoute({
      description: 'Auto-complete the inputs of your end users',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchAutoCompleteResponseSchema)),
            },
          },
          description: 'Unique terms available in given field for auto completion',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'API for auto-completion of inputs',
      tags: ['RV Search'],
    }),
    validator(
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
    describeRoute({
      description:
        'This endpoint provides search on RV inventory. This API produces a list of currently active RV from the market for the given search criteria. The API results are limited to allow pagination upto 5000 rows. \n The search API facilitates the following use cases - \n1. Search RV around a given geo-point within a given radius \n2. Search RV for a specific year / make / model or combination of these \n3. Search RV matching multiple year, make, model combinatins in the same search request\n4. Filter results by most RV specification attributes\n5. Filter RV within a given price / miles range\n6. Specify a sort order for the results on price / miles / listed date \n7. Search RV for a given City / State combination \n8. Get Facets to build the search drill downs \n9. Get Market averages for price/miles for your search',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(UKRVSearchResponseSchema)),
            },
          },
          description: 'List of all RV listings matching the search & filter criteria',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Gets active RV listings for the given search criteria',
      tags: ['RV Search'],
    }),
    validator(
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
