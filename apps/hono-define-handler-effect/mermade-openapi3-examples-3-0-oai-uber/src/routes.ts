import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ProductSchema = Schema.Struct({
  product_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles.',
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of product.' }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of product.' }),
  ),
  capacity: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Capacity of product. For example, 4 people.',
    }),
  ),
  image: Schema.optionalKey(
    Schema.String.annotate({ description: 'Image URL representing the product.' }),
  ),
})

export type Product = Schema.Schema.Type<typeof ProductSchema>

export const ProductListSchema = Schema.Struct({
  products: Schema.optionalKey(
    Schema.Array(ProductSchema).annotate({ description: 'Contains the list of products' }),
  ),
})

export type ProductList = Schema.Schema.Type<typeof ProductListSchema>

export const PriceEstimateSchema = Schema.Struct({
  product_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier representing a specific product for a given latitude & longitude. For example, uberX in San Francisco will have a different product_id than uberX in Los Angeles',
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: '[ISO 4217](http://en.wikipedia.org/wiki/ISO_4217) currency code.',
    }),
  ),
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name of product.' }),
  ),
  estimate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Formatted string of estimate in local currency of the start location. Estimate could be a range, a single number (flat rate) or "Metered" for TAXI.',
    }),
  ),
  low_estimate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Lower bound of the estimated price.' }),
  ),
  high_estimate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Upper bound of the estimated price.' }),
  ),
  surge_multiplier: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'Expected surge multiplier. Surge is active if surge_multiplier is greater than 1. Price estimate already factors in the surge multiplier.',
    }),
  ),
})

export type PriceEstimate = Schema.Schema.Type<typeof PriceEstimateSchema>

export const ProfileSchema = Schema.Struct({
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'First name of the Uber user.' }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Last name of the Uber user.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email address of the Uber user' }),
  ),
  picture: Schema.optionalKey(
    Schema.String.annotate({ description: 'Image URL of the Uber user.' }),
  ),
  promo_code: Schema.optionalKey(
    Schema.String.annotate({ description: 'Promo code of the Uber user.' }),
  ),
})

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const ActivitySchema = Schema.Struct({
  uuid: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier for the activity' }),
  ),
})

export type Activity = Schema.Schema.Type<typeof ActivitySchema>

export const ActivitiesSchema = Schema.Struct({
  offset: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Position in pagination.' }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of items to retrieve (100 max).',
    }),
  ),
  count: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of items available.',
    }),
  ),
  history: Schema.optionalKey(Schema.Array(ActivitySchema)),
})

export type Activities = Schema.Schema.Type<typeof ActivitiesSchema>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  message: Schema.optionalKey(Schema.String),
  fields: Schema.optionalKey(Schema.String),
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ApikeySecurityScheme = { type: 'apiKey', name: 'server_token', in: 'query' }

export const getProductsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ProductListSchema),
})

export const getEstimatesPriceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      start_longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      end_longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PriceEstimateSchema)),
})

export const getEstimatesTimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      start_latitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      start_longitude: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      ).pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      ),
      customer_uuid: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
      product_id: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ProductSchema)),
})

export const getMeHandler = defineHandler({ response: Schema.toStandardSchemaV1(ProfileSchema) })

export const getHistoryHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ActivitiesSchema),
})
