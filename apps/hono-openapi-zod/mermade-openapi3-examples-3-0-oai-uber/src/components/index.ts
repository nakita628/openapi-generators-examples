import * as z from 'zod'

export const ProductSchema = z
  .object({
    product_id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles.',
      })
      .exactOptional(),
    description: z.string().meta({ description: 'Description of product.' }).exactOptional(),
    display_name: z.string().meta({ description: 'Display name of product.' }).exactOptional(),
    capacity: z
      .int()
      .meta({ description: 'Capacity of product. For example, 4 people.' })
      .exactOptional(),
    image: z.string().meta({ description: 'Image URL representing the product.' }).exactOptional(),
  })
  .meta({ ref: 'Product' })

export type Product = z.infer<typeof ProductSchema>

export const ProductListSchema = z
  .object({
    products: z
      .array(ProductSchema)
      .meta({ description: 'Contains the list of products' })
      .exactOptional(),
  })
  .meta({ ref: 'ProductList' })

export type ProductList = z.infer<typeof ProductListSchema>

export const PriceEstimateSchema = z
  .object({
    product_id: z
      .string()
      .meta({
        description:
          'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles',
      })
      .exactOptional(),
    currency_code: z
      .string()
      .meta({ description: '[ISO 4217](http://en.wikipedia.org/wiki/ISO_4217) currency code.' })
      .exactOptional(),
    display_name: z.string().meta({ description: 'Display name of product.' }).exactOptional(),
    estimate: z
      .string()
      .meta({
        description:
          'Formatted string of estimate in local currency of the start location. Estimate could be a range, a single number (flat rate) or "Metered" for TAXI.',
      })
      .exactOptional(),
    low_estimate: z
      .number()
      .meta({ description: 'Lower bound of the estimated price.' })
      .exactOptional(),
    high_estimate: z
      .number()
      .meta({ description: 'Upper bound of the estimated price.' })
      .exactOptional(),
    surge_multiplier: z
      .number()
      .meta({
        description:
          'Expected surge multiplier. Surge is active if surge_multiplier is greater than 1. Price estimate already factors in the surge multiplier.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'PriceEstimate' })

export type PriceEstimate = z.infer<typeof PriceEstimateSchema>

export const ProfileSchema = z
  .object({
    first_name: z.string().meta({ description: 'First name of the Uber user.' }).exactOptional(),
    last_name: z.string().meta({ description: 'Last name of the Uber user.' }).exactOptional(),
    email: z.string().meta({ description: 'Email address of the Uber user' }).exactOptional(),
    picture: z.string().meta({ description: 'Image URL of the Uber user.' }).exactOptional(),
    promo_code: z.string().meta({ description: 'Promo code of the Uber user.' }).exactOptional(),
  })
  .meta({ ref: 'Profile' })

export type Profile = z.infer<typeof ProfileSchema>

export const ActivitySchema = z
  .object({
    uuid: z.string().meta({ description: 'Unique identifier for the activity' }).exactOptional(),
  })
  .meta({ ref: 'Activity' })

export type Activity = z.infer<typeof ActivitySchema>

export const ActivitiesSchema = z
  .object({
    offset: z.int32().meta({ description: 'Position in pagination.' }).exactOptional(),
    limit: z
      .int32()
      .meta({ description: 'Number of items to retrieve (100 max).' })
      .exactOptional(),
    count: z.int32().meta({ description: 'Total number of items available.' }).exactOptional(),
    history: z.array(ActivitySchema).exactOptional(),
  })
  .meta({ ref: 'Activities' })

export type Activities = z.infer<typeof ActivitiesSchema>

export const ErrorSchema = z
  .object({
    code: z.int32().exactOptional(),
    message: z.string().exactOptional(),
    fields: z.string().exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ApikeySecurityScheme = { type: 'apiKey', name: 'server_token', in: 'query' }
