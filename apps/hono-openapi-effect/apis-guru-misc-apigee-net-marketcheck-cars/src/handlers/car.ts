import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, SearchResponseSchema } from '../components'

export const carHandler = new Hono()
  .get(
    '/car/dealer/inventory/active',
    describeRoute({
      description: 'Get dealers active inventory',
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
      summary: 'Get dealers active inventory',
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
          dealer_id: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          source: Schema.optionalKey(Schema.String),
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
          in_transit: Schema.optionalKey(Schema.Literals(['true', 'false'])),
          seating_capacity: Schema.optionalKey(Schema.String),
          engine_size_range: Schema.optionalKey(Schema.String),
          powertrain_type: Schema.optionalKey(Schema.String),
          min_photo_links: Schema.optionalKey(Schema.String),
          min_photo_links_cached: Schema.optionalKey(Schema.String),
        }),
      ),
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
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(SearchResponseSchema)),
            },
          },
          description: 'Reacll info for the given vin',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Recall info by vin',
      tags: ['Recall Search'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          vin: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 10, {
              expected: 'a string of at least 10 characters',
            }),
          ),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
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
    (c) => { throw new Error('Not implemented') },
  )
