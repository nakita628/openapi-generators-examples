import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { ErrorSchema, MdsSchema } from '../components'

export const mdsHandler = new Hono().get(
  '/mds/car',
  describeRoute({
    description: 'Get the basic information on specifications for a car identified by a valid VIN',
    operationId: 'getMDS',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(MdsSchema)) } },
        description: 'Provides Market Days supply for year make model or trim combination',
      },
      default: {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Error',
      },
    },
    summary: 'Market Days Supply',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        api_key: Schema.optionalKey(Schema.String),
        vin: Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 10, {
              expected: 'a string of at least 10 characters',
            }),
          ),
        ),
        exact: Schema.String.check(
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
            .check(Schema.isInt32()),
        ),
        zip: Schema.optionalKey(Schema.String),
        msa_code: Schema.optionalKey(Schema.String),
        debug: Schema.String.check(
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
        include_sold: Schema.String.check(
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
        country: Schema.Literals(['US', 'CA', 'us', 'ca']).pipe(
          Schema.withDecodingDefaultType(Effect.succeed('US')),
        ),
        state: Schema.optionalKey(Schema.String),
        city: Schema.optionalKey(Schema.String),
        ymmt: Schema.optionalKey(Schema.String),
        car_type: Schema.optionalKey(Schema.Literals(['new', 'used', 'certified'])),
        lease_term: Schema.optionalKey(Schema.String),
        lease_down_payment: Schema.optionalKey(Schema.String),
        lease_emp: Schema.optionalKey(Schema.String),
        finance_loan_term: Schema.optionalKey(Schema.String),
        finance_loan_apr: Schema.optionalKey(Schema.String),
        finance_emp: Schema.optionalKey(Schema.String),
        finance_down_payment: Schema.optionalKey(Schema.String),
        finance_down_payment_per: Schema.optionalKey(Schema.String),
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
        dealer_id: Schema.optionalKey(Schema.String),
        source: Schema.optionalKey(Schema.String),
        body_type: Schema.optionalKey(Schema.String),
        body_subtype: Schema.optionalKey(Schema.String),
        vehicle_type: Schema.optionalKey(Schema.String),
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
        dealership_group_name: Schema.optionalKey(Schema.String),
        dom_active_range: Schema.optionalKey(Schema.String),
        dom_180_range: Schema.optionalKey(Schema.String),
        fuel_type: Schema.optionalKey(Schema.String),
        dealer_type: Schema.optionalKey(Schema.Literals(['franchise', 'independent'])),
        engine_size_range: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
