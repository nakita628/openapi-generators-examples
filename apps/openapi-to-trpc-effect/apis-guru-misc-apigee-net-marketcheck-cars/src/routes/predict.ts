import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import { FareValueSchema, PricePredictionSchema } from '../components'

const t = initTRPC.create()

export const predictRouter = t.router({
  getPredictCarPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          vin: Schema.optionalKey(Schema.String),
          car_type: Schema.Literals(['used', 'new']),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          is_certified: Schema.optionalKey(Schema.Boolean),
          carfax_1_owner: Schema.optionalKey(Schema.Boolean),
          carfax_clean_title: Schema.optionalKey(Schema.Boolean),
          base_exterior_color: Schema.optionalKey(Schema.String),
          base_interior_color: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.Literals(['Manual', 'Automatic'])),
          drivetrain: Schema.optionalKey(Schema.Literals(['4WD', 'AWD', 'FWD', 'RWD'])),
          engine_size: Schema.optionalKey(Schema.Number),
          engine_block: Schema.optionalKey(Schema.Literals(['I', 'V', 'H'])),
          cylinders: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          doors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          highway_mpg: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          city_mpg: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          miles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          zip: Schema.optionalKey(Schema.String),
          country: Schema.Literals(['us', 'ca']).pipe(
            Schema.withDecodingDefault(Effect.succeed('us')),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PricePredictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictCarUkFmv: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          vrm: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          variant: Schema.optionalKey(Schema.String),
          miles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          postal_code: Schema.optionalKey(Schema.String),
          radius: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FareValueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictCarUkPrice: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          api_key: Schema.optionalKey(Schema.String),
          vrm: Schema.optionalKey(Schema.String),
          year: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          make: Schema.optionalKey(Schema.String),
          model: Schema.optionalKey(Schema.String),
          trim: Schema.optionalKey(Schema.String),
          base_exterior_color: Schema.optionalKey(Schema.String),
          transmission: Schema.optionalKey(Schema.Literals(['Manual', 'Automatic'])),
          drivetrain: Schema.optionalKey(Schema.String),
          engine_size: Schema.optionalKey(Schema.Number),
          cylinders: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          doors: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          fuel_type: Schema.optionalKey(Schema.String),
          highway_mpg: Schema.optionalKey(Schema.Number),
          city_mpg: Schema.optionalKey(Schema.Number),
          combined_mpg: Schema.optionalKey(Schema.Number),
          latitude: Schema.optionalKey(Schema.Number),
          longitude: Schema.optionalKey(Schema.Number),
          miles: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          zip: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PricePredictionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
