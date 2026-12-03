import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ProductSchema = type({
  'product_id?': type('string').describe(
    'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles.',
  ),
  'description?': type('string').describe('Description of product.'),
  'display_name?': type('string').describe('Display name of product.'),
  'capacity?': type('number.integer').describe('Capacity of product. For example, 4 people.'),
  'image?': type('string').describe('Image URL representing the product.'),
}).configure({ ref: 'Product' })

export type Product = typeof ProductSchema.infer

export const ProductListSchema = type({
  'products?': type(ProductSchema).array().describe('Contains the list of products'),
}).configure({ ref: 'ProductList' })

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
}).configure({ ref: 'PriceEstimate' })

export type PriceEstimate = typeof PriceEstimateSchema.infer

export const ProfileSchema = type({
  'first_name?': type('string').describe('First name of the Uber user.'),
  'last_name?': type('string').describe('Last name of the Uber user.'),
  'email?': type('string').describe('Email address of the Uber user'),
  'picture?': type('string').describe('Image URL of the Uber user.'),
  'promo_code?': type('string').describe('Promo code of the Uber user.'),
}).configure({ ref: 'Profile' })

export type Profile = typeof ProfileSchema.infer

export const ActivitySchema = type({
  'uuid?': type('string').describe('Unique identifier for the activity'),
}).configure({ ref: 'Activity' })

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
}).configure({ ref: 'Activities' })

export type Activities = typeof ActivitiesSchema.infer

export const ErrorSchema = type({
  'code?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'message?': 'string',
  'fields?': 'string',
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const ApikeySecurityScheme = { type: 'apiKey', name: 'server_token', in: 'query' }
