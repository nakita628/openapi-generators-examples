import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ProductSchema = type({
  'product_id?': type('string').describe(
    'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles.',
  ),
  'description?': type('string').describe('Description of product.'),
  'display_name?': type('string').describe('Display name of product.'),
  'capacity?': type('number.integer').describe('Capacity of product. For example, 4 people.'),
  'image?': type('string').describe('Image URL representing the product.'),
})

export type Product = typeof ProductSchema.infer

export const ProductListSchema = type({
  'products?': type(ProductSchema).array().describe('Contains the list of products'),
})

export type ProductList = typeof ProductListSchema.infer

export const PriceEstimateSchema = type({
  'product_id?': type('string').describe(
    'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles',
  ),
  'currency_code?': type('string').describe(
    '[ISO 4217](http://en.wikipedia.org/wiki/ISO_4217) currency code.',
  ),
  'display_name?': type('string').describe('Display name of product.'),
  'estimate?': type('string').describe(
    'Formatted string of estimate in local currency of the start location. Estimate could be a range, a single number (flat rate) or "Metered" for TAXI.',
  ),
  'low_estimate?': type('number').describe('Lower bound of the estimated price.'),
  'high_estimate?': type('number').describe('Upper bound of the estimated price.'),
  'surge_multiplier?': type('number').describe(
    'Expected surge multiplier. Surge is active if surge_multiplier is greater than 1. Price estimate already factors in the surge multiplier.',
  ),
})

export type PriceEstimate = typeof PriceEstimateSchema.infer

export const ProfileSchema = type({
  'first_name?': type('string').describe('First name of the Uber user.'),
  'last_name?': type('string').describe('Last name of the Uber user.'),
  'email?': type('string').describe('Email address of the Uber user'),
  'picture?': type('string').describe('Image URL of the Uber user.'),
  'promo_code?': type('string').describe('Promo code of the Uber user.'),
})

export type Profile = typeof ProfileSchema.infer

export const ActivitySchema = type({
  'uuid?': type('string').describe('Unique identifier for the activity'),
})

export type Activity = typeof ActivitySchema.infer

export const ActivitiesSchema = type({
  'offset?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Position in pagination.',
  ),
  'limit?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of items to retrieve (100 max).',
  ),
  'count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Total number of items available.',
  ),
  'history?': type(ActivitySchema).array(),
})

export type Activities = typeof ActivitiesSchema.infer

export const ErrorSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
  'fields?': 'string',
})

export type Error = typeof ErrorSchema.infer

export const ApikeySecurityScheme = { type: 'apiKey', name: 'server_token', in: 'query' }

export const getProductsHandler = defineHandler({
  query: {
    '~standard': type({
      latitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      longitude: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
    })['~standard'],
  },
  response: { '~standard': ProductListSchema['~standard'] },
})

export const getEstimatesPriceHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type(PriceEstimateSchema).array()['~standard'] },
})

export const getEstimatesTimeHandler = defineHandler({
  query: {
    '~standard': type({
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
    })['~standard'],
  },
  response: { '~standard': type(ProductSchema).array()['~standard'] },
})

export const getMeHandler = defineHandler({ response: { '~standard': ProfileSchema['~standard'] } })

export const getHistoryHandler = defineHandler({
  query: {
    '~standard': type({
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ActivitiesSchema['~standard'] },
})
