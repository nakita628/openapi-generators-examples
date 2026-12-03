import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const TagSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.optionalKey(Schema.String),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const PetSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  name: Schema.String.annotate({ jsonSchemaExamples: ['doggie'] }),
  photoUrls: Schema.Array(Schema.String),
  tags: Schema.optionalKey(Schema.Array(TagSchema)),
  status: Schema.optionalKey(
    Schema.Literals(['available', 'pending', 'sold']).annotate({
      description: 'pet status in the store',
    }),
  ),
})

export type Pet = Schema.Schema.Type<typeof PetSchema>

export const PetstoreAuthSecurityScheme = {
  type: 'oauth2',
  flows: {
    implicit: {
      authorizationUrl: 'http://petstore.swagger.io/oauth/dialog',
      scopes: { 'write:pets': 'modify pets in your account', 'read:pets': 'read your pets' },
    },
  },
}

export const getXCodeSamplesHandler = defineHandler({})

export const postXCodeSamplesHandler = defineHandler({ json: Schema.toStandardSchemaV1(TagSchema) })

export const postXHeadersHandler = defineHandler({})

export const patchXHeadersHandler = defineHandler({})

export const postXExplorerEnabledHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PetSchema),
})

export const patchXExplorerEnabledHandler = defineHandler({
  json: Schema.toStandardSchemaV1(PetSchema),
})

export const getXSamplesLanguagesHandler = defineHandler({})

export const postXSamplesLanguagesHandler = defineHandler({})

export const postXProxyEnabledHandler = defineHandler({})

export const patchXProxyEnabledHandler = defineHandler({})

export const postXMetricsEnabledHandler = defineHandler({})

export const patchXMetricsEnabledHandler = defineHandler({})
