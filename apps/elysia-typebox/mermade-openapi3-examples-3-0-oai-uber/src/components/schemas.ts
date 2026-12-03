import { t } from 'elysia'

export const ProductSchema = t.Object({
  product_id: t.Optional(
    t.String({
      description:
        'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles.',
    }),
  ),
  description: t.Optional(t.String({ description: 'Description of product.' })),
  display_name: t.Optional(t.String({ description: 'Display name of product.' })),
  capacity: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Capacity of product. For example, 4 people.',
    }),
  ),
  image: t.Optional(t.String({ description: 'Image URL representing the product.' })),
})

export const ProductListSchema = t.Object({
  products: t.Optional(t.Array(ProductSchema, { description: 'Contains the list of products' })),
})

export const PriceEstimateSchema = t.Object({
  product_id: t.Optional(
    t.String({
      description:
        'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles',
    }),
  ),
  currency_code: t.Optional(
    t.String({ description: '[ISO 4217](http://en.wikipedia.org/wiki/ISO_4217) currency code.' }),
  ),
  display_name: t.Optional(t.String({ description: 'Display name of product.' })),
  estimate: t.Optional(
    t.String({
      description:
        'Formatted string of estimate in local currency of the start location. Estimate could be a range, a single number (flat rate) or "Metered" for TAXI.',
    }),
  ),
  low_estimate: t.Optional(t.Number({ description: 'Lower bound of the estimated price.' })),
  high_estimate: t.Optional(t.Number({ description: 'Upper bound of the estimated price.' })),
  surge_multiplier: t.Optional(
    t.Number({
      description:
        'Expected surge multiplier. Surge is active if surge_multiplier is greater than 1. Price estimate already factors in the surge multiplier.',
    }),
  ),
})

export const ProfileSchema = t.Object({
  first_name: t.Optional(t.String({ description: 'First name of the Uber user.' })),
  last_name: t.Optional(t.String({ description: 'Last name of the Uber user.' })),
  email: t.Optional(t.String({ description: 'Email address of the Uber user' })),
  picture: t.Optional(t.String({ description: 'Image URL of the Uber user.' })),
  promo_code: t.Optional(t.String({ description: 'Promo code of the Uber user.' })),
})

export const ActivitySchema = t.Object({
  uuid: t.Optional(t.String({ description: 'Unique identifier for the activity' })),
})

export const ActivitiesSchema = t.Object({
  offset: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Position in pagination.',
    }),
  ),
  limit: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of items to retrieve (100 max).',
    }),
  ),
  count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Total number of items available.',
    }),
  ),
  history: t.Optional(t.Array(ActivitySchema)),
})

export const ErrorSchema = t.Object({
  code: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  message: t.Optional(t.String()),
  fields: t.Optional(t.String()),
})
