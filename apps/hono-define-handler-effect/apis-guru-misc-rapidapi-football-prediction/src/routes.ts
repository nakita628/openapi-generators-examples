import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const getApiV2ListFederationsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-rapidapi-key': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
})

export const getApiV2ListMarketsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-rapidapi-key': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          all: Schema.optionalKey(Schema.Array(Schema.String)),
          allowed_for_your_subscription: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    }),
  ),
})

export const getApiV2PerformanceStatsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-rapidapi-key': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      data: Schema.optionalKey(
        Schema.Struct({
          accuracy: Schema.optionalKey(
            Schema.Struct({
              last_14_days: Schema.optionalKey(Schema.Number),
              last_30_days: Schema.optionalKey(Schema.Number),
              last_7_days: Schema.optionalKey(Schema.Number),
              yesterday: Schema.optionalKey(Schema.Number),
            }),
          ),
          details: Schema.optionalKey(
            Schema.Struct({
              last_14_days: Schema.optionalKey(
                Schema.Struct({
                  lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
              last_30_days: Schema.optionalKey(
                Schema.Struct({
                  lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
              last_7_days: Schema.optionalKey(
                Schema.Struct({
                  lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
              yesterday: Schema.optionalKey(
                Schema.Struct({
                  lost: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  pending: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  postponed: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  won: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                }),
              ),
            }),
          ),
          market: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
})

export const getApiV2PredictionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-rapidapi-key': Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
  ),
})

export const getApiV2PredictionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }),
  ),
})
