import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ProductSchema, PriceEstimateSchema, ErrorSchema } from '../components'

export const estimatesHandler = new Hono()
  .get(
    '/estimates/price',
    describeRoute({
      summary: 'Price Estimates',
      description:
        'The Price Estimates endpoint returns an estimated price range for each product offered at a given location. The price estimate is provided as a formatted string with the full price range and the localized currency symbol.<br><br>The response also includes low and high estimates, and the [ISO 4217](http://en.wikipedia.org/wiki/ISO_4217) currency code for situations requiring currency conversion. When surge is active for a particular product, its surge_multiplier will be greater than 1, but the price estimate already factors in this multiplier.',
      tags: ['Estimates'],
      responses: {
        '200': {
          description: 'An array of price estimates by product',
          content: { 'application/json': { schema: resolver(type(PriceEstimateSchema).array()) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        start_latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        start_longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        end_latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        end_longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/estimates/time',
    describeRoute({
      summary: 'Time Estimates',
      description:
        'The Time Estimates endpoint returns ETAs for all products offered at a given location, with the responses expressed as integers in seconds. We recommend that this endpoint be called every minute to provide the most accurate, up-to-date ETAs.',
      tags: ['Estimates'],
      responses: {
        '200': {
          description: 'An array of products',
          content: { 'application/json': { schema: resolver(type(ProductSchema).array()) } },
        },
        default: {
          description: 'Unexpected error',
          content: { 'application/json': { schema: resolver(ErrorSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        start_latitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        start_longitude: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'customer_uuid?': 'string.uuid',
        'product_id?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
