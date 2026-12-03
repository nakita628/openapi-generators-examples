import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ErrorSchema, MdsSchema } from '../components'

export const mdsHandler = new Hono().get(
  '/mds/car',
  describeRoute({
    description: 'Get the basic information on specifications for a car identified by a valid VIN',
    operationId: 'getMDS',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(MdsSchema) } },
        description: 'Provides Market Days supply for year make model or trim combination',
      },
      default: {
        content: { 'application/json': { schema: resolver(ErrorSchema) } },
        description: 'Error',
      },
    },
    summary: 'Market Days Supply',
    tags: ['Cars Market API'],
  }),
  validator(
    'query',
    type({
      'api_key?': 'string',
      'vin?': type('string').narrow(
        (data, ctx) => [...data].length >= 10 || ctx.mustBe('at least 10 characters'),
      ),
      'exact?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'zip?': 'string',
      'msa_code?': 'string',
      'debug?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'include_sold?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
  ),
  (c) => { throw new Error('Not implemented') },
)
