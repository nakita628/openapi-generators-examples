import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { FareValueSchema, PricePredictionSchema } from '../components'

const t = initTRPC.create()

export const predictRouter = t.router({
  getPredictCarPrice: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'vin?': 'string',
        car_type: "'used' | 'new'",
        'year?': 'number.integer',
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'is_certified?': 'boolean',
        'carfax_1_owner?': 'boolean',
        'carfax_clean_title?': 'boolean',
        'base_exterior_color?': 'string',
        'base_interior_color?': 'string',
        'transmission?': "'Manual' | 'Automatic'",
        'drivetrain?': "'4WD' | 'AWD' | 'FWD' | 'RWD'",
        'engine_size?': 'number',
        'engine_block?': "'I' | 'V' | 'H'",
        'cylinders?': 'number.integer',
        'doors?': 'number.integer',
        'highway_mpg?': 'number.integer',
        'city_mpg?': 'number.integer',
        'latitude?': 'number',
        'longitude?': 'number',
        'miles?': 'number.integer',
        'zip?': 'string',
        'country?': "'us' | 'ca'",
      }),
    )
    .output(PricePredictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictCarUkFmv: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'vrm?': 'string',
        'year?': 'number.integer',
        'make?': 'string',
        'model?': 'string',
        'variant?': 'string',
        'miles?': 'number.integer',
        'postal_code?': 'string',
        'radius?': 'number.integer',
      }),
    )
    .output(FareValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPredictCarUkPrice: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'vrm?': 'string',
        'year?': 'number.integer',
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'base_exterior_color?': 'string',
        'transmission?': "'Manual' | 'Automatic'",
        'drivetrain?': 'string',
        'engine_size?': 'number',
        'cylinders?': 'number.integer',
        'doors?': 'number.integer',
        'fuel_type?': 'string',
        'highway_mpg?': 'number',
        'city_mpg?': 'number',
        'combined_mpg?': 'number',
        'latitude?': 'number',
        'longitude?': 'number',
        'miles?': 'number.integer',
        'zip?': 'string',
      }),
    )
    .output(PricePredictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
