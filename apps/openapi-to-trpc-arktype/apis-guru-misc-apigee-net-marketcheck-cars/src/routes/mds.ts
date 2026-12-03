import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MdsSchema } from '../components'

const t = initTRPC.create()

export const mdsRouter = t.router({
  getMdsCar: t.procedure
    .input(
      type({
        'api_key?': 'string',
        'vin?': type('string').narrow(
          (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
        ),
        'exact?': 'boolean',
        'latitude?': 'number',
        'longitude?': 'number',
        'radius?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'zip?': 'string',
        'msa_code?': 'string',
        'debug?': 'boolean',
        'include_sold?': 'boolean',
        'country?': "'US' | 'CA' | 'us' | 'ca'",
        'state?': 'string',
        'city?': 'string',
        'ymmt?': 'string',
        'car_type?': "'new' | 'used' | 'certified'",
        'lease_term?': 'string',
        'lease_down_payment?': 'string',
        'lease_emp?': 'string',
        'finance_loan_term?': 'string',
        'finance_loan_apr?': 'string',
        'finance_emp?': 'string',
        'finance_down_payment?': 'string',
        'finance_down_payment_per?': 'string',
        'carfax_1_owner?': "'true' | 'false'",
        'carfax_clean_title?': "'true' | 'false'",
        'year?': type('string').narrow(
          (data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'),
        ),
        'make?': 'string',
        'model?': 'string',
        'trim?': 'string',
        'dealer_id?': 'string',
        'source?': 'string',
        'body_type?': 'string',
        'body_subtype?': 'string',
        'vehicle_type?': 'string',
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
        'dealership_group_name?': 'string',
        'dom_active_range?': 'string',
        'dom_180_range?': 'string',
        'fuel_type?': 'string',
        'dealer_type?': "'franchise' | 'independent'",
        'engine_size_range?': 'string',
      }),
    )
    .output(MdsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
