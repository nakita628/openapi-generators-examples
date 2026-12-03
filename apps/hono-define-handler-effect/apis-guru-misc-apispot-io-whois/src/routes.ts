import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const BatchSchema = Schema.Struct({
  completed: Schema.optionalKey(Schema.Boolean),
  count: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  created_at: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  operation: Schema.optionalKey(Schema.String),
  results: Schema.optionalKey(Schema.Array(Schema.Unknown)),
  status: Schema.optionalKey(Schema.String),
})

export type Batch = Schema.Schema.Type<typeof BatchSchema>

export const ArrayOfBatchSchema = Schema.Struct({
  batches: Schema.optionalKey(Schema.Array(BatchSchema)),
})

export type ArrayOfBatch = Schema.Schema.Type<typeof ArrayOfBatchSchema>

export const ApiKeyAuthSecurityScheme = {
  description: "API Key can be found on your 'Account' page upon login.",
  in: 'header',
  name: 'X-API-KEY',
  type: 'apiKey',
}

export const getBatchHandler = defineHandler({
  response: Schema.toStandardSchemaV1(ArrayOfBatchSchema),
})

export const postBatchHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      domains: Schema.Array(Schema.String).annotate({
        jsonSchemaExamples: [['foo.com', 'foo.net', 'foo.io']],
      }),
      operation: Schema.Literals(['whois', 'check']),
      options: Schema.optionalKey(
        Schema.Struct({
          format: Schema.optionalKey(Schema.Literals(['raw', 'formatted', 'json'])),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BatchSchema),
})

export const getBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(BatchSchema),
})

export const deleteBatchIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getDbHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ query: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getDomainsDomainCheckHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ isAvailable: Schema.optionalKey(Schema.Boolean) }),
  ),
})

export const getDomainsDomainRankHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({ rank: Schema.optionalKey(Schema.Number) })),
})

export const getDomainsDomainWhoisHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ domain: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ format: Schema.optionalKey(Schema.Literals(['raw', 'formatted', 'json'])) }),
  ),
})
