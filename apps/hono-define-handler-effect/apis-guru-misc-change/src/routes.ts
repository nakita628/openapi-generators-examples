import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const getApiV1DonationsCarbonCalculateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      origin_address: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      destination_address: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      distance_mi: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      weight_lb: Schema.String.check(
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
      transportation_method: Schema.optionalKey(Schema.Literals(['air', 'truck', 'rail', 'sea'])),
    }),
  ),
})

export const getApiV1DonationsCarbonStatsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postApiV1DonationsCreateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      amount: Schema.String,
      nonprofit_id: Schema.String,
      funding_source: Schema.Literals(['merchant', 'customer']),
      zip_code: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getApiV1DonationsCryptoCalculateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
      currency: Schema.Literals(['eth', 'btc']),
    }),
  ),
})

export const getApiV1DonationsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getApiV1DonationsShowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getApiV1NonprofitsListHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/)).pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const getApiV1NonprofitsShowHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})
