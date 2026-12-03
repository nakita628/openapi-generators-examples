import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      api_key: z.string().exactOptional(),
      vin: z.string().min(10).exactOptional(),
      exact: z.stringbool().default(false).exactOptional(),
      latitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      longitude: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        )
        .exactOptional(),
      radius: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        )
        .exactOptional(),
      zip: z.string().exactOptional(),
      msa_code: z.string().exactOptional(),
      debug: z.stringbool().default(false).exactOptional(),
      include_sold: z.stringbool().default(false).exactOptional(),
      country: z.enum(['US', 'CA', 'us', 'ca']).default('US').exactOptional(),
      state: z.string().exactOptional(),
      city: z.string().exactOptional(),
      ymmt: z.string().exactOptional(),
      car_type: z.enum(['new', 'used', 'certified']).exactOptional(),
      lease_term: z.string().exactOptional(),
      lease_down_payment: z.string().exactOptional(),
      lease_emp: z.string().exactOptional(),
      finance_loan_term: z.string().exactOptional(),
      finance_loan_apr: z.string().exactOptional(),
      finance_emp: z.string().exactOptional(),
      finance_down_payment: z.string().exactOptional(),
      finance_down_payment_per: z.string().exactOptional(),
      carfax_1_owner: z.enum(['true', 'false']).exactOptional(),
      carfax_clean_title: z.enum(['true', 'false']).exactOptional(),
      year: z.string().min(4).exactOptional(),
      make: z.string().exactOptional(),
      model: z.string().exactOptional(),
      trim: z.string().exactOptional(),
      dealer_id: z.string().exactOptional(),
      source: z.string().exactOptional(),
      body_type: z.string().exactOptional(),
      body_subtype: z.string().exactOptional(),
      vehicle_type: z.string().exactOptional(),
      cylinders: z.string().exactOptional(),
      transmission: z.string().exactOptional(),
      doors: z.string().exactOptional(),
      drivetrain: z.string().exactOptional(),
      exterior_color: z.string().exactOptional(),
      interior_color: z.string().exactOptional(),
      base_exterior_color: z.string().exactOptional(),
      base_interior_color: z.string().exactOptional(),
      engine: z.string().exactOptional(),
      engine_size: z.string().exactOptional(),
      engine_aspiration: z.string().exactOptional(),
      engine_block: z.string().exactOptional(),
      highway_mpg_range: z.string().exactOptional(),
      city_mpg_range: z.string().exactOptional(),
      miles_range: z.string().exactOptional(),
      price_range: z.string().exactOptional(),
      msrp_range: z.string().exactOptional(),
      dom_range: z.string().exactOptional(),
      dealership_group_name: z.string().exactOptional(),
      dom_active_range: z.string().exactOptional(),
      dom_180_range: z.string().exactOptional(),
      fuel_type: z.string().exactOptional(),
      dealer_type: z.enum(['franchise', 'independent']).exactOptional(),
      engine_size_range: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
