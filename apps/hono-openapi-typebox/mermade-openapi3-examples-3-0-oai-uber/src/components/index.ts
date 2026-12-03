import { Type, type Static } from 'typebox'

export const ProductSchema = Type.Object(
  {
    product_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles.',
      }),
    ),
    description: Type.Optional(Type.String({ description: 'Description of product.' })),
    display_name: Type.Optional(Type.String({ description: 'Display name of product.' })),
    capacity: Type.Optional(
      Type.Integer({ description: 'Capacity of product. For example, 4 people.' }),
    ),
    image: Type.Optional(Type.String({ description: 'Image URL representing the product.' })),
  },
  { ref: 'Product' },
)

export type Product = Static<typeof ProductSchema>

export const ProductListSchema = Type.Object(
  {
    products: Type.Optional(
      Type.Array(ProductSchema, { description: 'Contains the list of products' }),
    ),
  },
  { ref: 'ProductList' },
)

export type ProductList = Static<typeof ProductListSchema>

export const PriceEstimateSchema = Type.Object(
  {
    product_id: Type.Optional(
      Type.String({
        description:
          'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles',
      }),
    ),
    currency_code: Type.Optional(
      Type.String({
        description: '[ISO 4217](http://en.wikipedia.org/wiki/ISO_4217) currency code.',
      }),
    ),
    display_name: Type.Optional(Type.String({ description: 'Display name of product.' })),
    estimate: Type.Optional(
      Type.String({
        description:
          'Formatted string of estimate in local currency of the start location. Estimate could be a range, a single number (flat rate) or "Metered" for TAXI.',
      }),
    ),
    low_estimate: Type.Optional(
      Type.Number({ description: 'Lower bound of the estimated price.' }),
    ),
    high_estimate: Type.Optional(
      Type.Number({ description: 'Upper bound of the estimated price.' }),
    ),
    surge_multiplier: Type.Optional(
      Type.Number({
        description:
          'Expected surge multiplier. Surge is active if surge_multiplier is greater than 1. Price estimate already factors in the surge multiplier.',
      }),
    ),
  },
  { ref: 'PriceEstimate' },
)

export type PriceEstimate = Static<typeof PriceEstimateSchema>

export const ProfileSchema = Type.Object(
  {
    first_name: Type.Optional(Type.String({ description: 'First name of the Uber user.' })),
    last_name: Type.Optional(Type.String({ description: 'Last name of the Uber user.' })),
    email: Type.Optional(Type.String({ description: 'Email address of the Uber user' })),
    picture: Type.Optional(Type.String({ description: 'Image URL of the Uber user.' })),
    promo_code: Type.Optional(Type.String({ description: 'Promo code of the Uber user.' })),
  },
  { ref: 'Profile' },
)

export type Profile = Static<typeof ProfileSchema>

export const ActivitySchema = Type.Object(
  { uuid: Type.Optional(Type.String({ description: 'Unique identifier for the activity' })) },
  { ref: 'Activity' },
)

export type Activity = Static<typeof ActivitySchema>

export const ActivitiesSchema = Type.Object(
  {
    offset: Type.Optional(Type.Integer({ description: 'Position in pagination.' })),
    limit: Type.Optional(Type.Integer({ description: 'Number of items to retrieve (100 max).' })),
    count: Type.Optional(Type.Integer({ description: 'Total number of items available.' })),
    history: Type.Optional(Type.Array(ActivitySchema)),
  },
  { ref: 'Activities' },
)

export type Activities = Static<typeof ActivitiesSchema>

export const ErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    message: Type.Optional(Type.String()),
    fields: Type.Optional(Type.String()),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ApikeySecurityScheme = { type: 'apiKey', name: 'server_token', in: 'query' }
