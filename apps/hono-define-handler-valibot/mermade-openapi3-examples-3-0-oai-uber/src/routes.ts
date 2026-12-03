import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ProductSchema = v.partial(
  v.object({
    product_id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles.',
      ),
    ),
    description: v.pipe(v.string(), v.description('Description of product.')),
    display_name: v.pipe(v.string(), v.description('Display name of product.')),
    capacity: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Capacity of product. For example, 4 people.'),
    ),
    image: v.pipe(v.string(), v.description('Image URL representing the product.')),
  }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductListSchema = v.partial(
  v.object({
    products: v.pipe(v.array(ProductSchema), v.description('Contains the list of products')),
  }),
)

export type ProductList = v.InferOutput<typeof ProductListSchema>

export const PriceEstimateSchema = v.partial(
  v.object({
    product_id: v.pipe(
      v.string(),
      v.description(
        'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles',
      ),
    ),
    currency_code: v.pipe(
      v.string(),
      v.description('[ISO 4217](http://en.wikipedia.org/wiki/ISO_4217) currency code.'),
    ),
    display_name: v.pipe(v.string(), v.description('Display name of product.')),
    estimate: v.pipe(
      v.string(),
      v.description(
        'Formatted string of estimate in local currency of the start location. Estimate could be a range, a single number (flat rate) or "Metered" for TAXI.',
      ),
    ),
    low_estimate: v.pipe(v.number(), v.description('Lower bound of the estimated price.')),
    high_estimate: v.pipe(v.number(), v.description('Upper bound of the estimated price.')),
    surge_multiplier: v.pipe(
      v.number(),
      v.description(
        'Expected surge multiplier. Surge is active if surge_multiplier is greater than 1. Price estimate already factors in the surge multiplier.',
      ),
    ),
  }),
)

export type PriceEstimate = v.InferOutput<typeof PriceEstimateSchema>

export const ProfileSchema = v.partial(
  v.object({
    first_name: v.pipe(v.string(), v.description('First name of the Uber user.')),
    last_name: v.pipe(v.string(), v.description('Last name of the Uber user.')),
    email: v.pipe(v.string(), v.description('Email address of the Uber user')),
    picture: v.pipe(v.string(), v.description('Image URL of the Uber user.')),
    promo_code: v.pipe(v.string(), v.description('Promo code of the Uber user.')),
  }),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const ActivitySchema = v.partial(
  v.object({ uuid: v.pipe(v.string(), v.description('Unique identifier for the activity')) }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const ActivitiesSchema = v.partial(
  v.object({
    offset: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Position in pagination.'),
    ),
    limit: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of items to retrieve (100 max).'),
    ),
    count: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Total number of items available.'),
    ),
    history: v.array(ActivitySchema),
  }),
)

export type Activities = v.InferOutput<typeof ActivitiesSchema>

export const ErrorSchema = v.partial(
  v.object({
    code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    message: v.string(),
    fields: v.string(),
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ApikeySecurityScheme = { type: 'apiKey', name: 'server_token', in: 'query' }

export const getProductsHandler = defineHandler({
  query: v.object({
    latitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    longitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: ProductListSchema,
})

export const getEstimatesPriceHandler = defineHandler({
  query: v.object({
    start_latitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    start_longitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_latitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    end_longitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
  }),
  response: v.array(PriceEstimateSchema),
})

export const getEstimatesTimeHandler = defineHandler({
  query: v.object({
    start_latitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    start_longitude: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
    ),
    customer_uuid: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    ),
    product_id: v.optional(v.string()),
  }),
  response: v.array(ProductSchema),
})

export const getMeHandler = defineHandler({ response: ProfileSchema })

export const getHistoryHandler = defineHandler({
  query: v.partial(
    v.object({
      offset: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: ActivitiesSchema,
})
