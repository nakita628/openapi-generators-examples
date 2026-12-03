import * as v from 'valibot'

export const ProductSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Product' }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ProductListSchema = v.pipe(
  v.partial(
    v.object({
      products: v.pipe(v.array(ProductSchema), v.description('Contains the list of products')),
    }),
  ),
  v.metadata({ ref: 'ProductList' }),
)

export type ProductList = v.InferOutput<typeof ProductListSchema>

export const PriceEstimateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PriceEstimate' }),
)

export type PriceEstimate = v.InferOutput<typeof PriceEstimateSchema>

export const ProfileSchema = v.pipe(
  v.partial(
    v.object({
      first_name: v.pipe(v.string(), v.description('First name of the Uber user.')),
      last_name: v.pipe(v.string(), v.description('Last name of the Uber user.')),
      email: v.pipe(v.string(), v.description('Email address of the Uber user')),
      picture: v.pipe(v.string(), v.description('Image URL of the Uber user.')),
      promo_code: v.pipe(v.string(), v.description('Promo code of the Uber user.')),
    }),
  ),
  v.metadata({ ref: 'Profile' }),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const ActivitySchema = v.pipe(
  v.partial(
    v.object({ uuid: v.pipe(v.string(), v.description('Unique identifier for the activity')) }),
  ),
  v.metadata({ ref: 'Activity' }),
)

export type Activity = v.InferOutput<typeof ActivitySchema>

export const ActivitiesSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Activities' }),
)

export type Activities = v.InferOutput<typeof ActivitiesSchema>

export const ErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      message: v.string(),
      fields: v.string(),
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ApikeySecurityScheme = { type: 'apiKey', name: 'server_token', in: 'query' }
