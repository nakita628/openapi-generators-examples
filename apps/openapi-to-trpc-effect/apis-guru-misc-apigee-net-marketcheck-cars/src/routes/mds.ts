import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { MdsSchema } from '../components'

const t = initTRPC.create()

export const mdsRouter = t.router({
  getMdsCar: t.procedure
    .input(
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
          exact: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          radius: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
          zip: Schema.optionalKey(Schema.String),
          msa_code: Schema.optionalKey(Schema.String),
          debug: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          include_sold: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
          country: Schema.Literals(['US', 'CA', 'us', 'ca']).pipe(
            Schema.withDecodingDefault(Effect.succeed('US')),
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
    )
    .output(Schema.toStandardSchemaV1(MdsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
