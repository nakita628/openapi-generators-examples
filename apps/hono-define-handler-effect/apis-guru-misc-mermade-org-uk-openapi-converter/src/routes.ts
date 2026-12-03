import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ValidationResultSchema = Schema.Struct({ openapi: Schema.String })

export type ValidationResult = Schema.Schema.Type<typeof ValidationResultSchema>

export const getBadgeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))) }),
  ),
})

export const getConvertHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const postConvertHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      filename: Schema.optionalKey(
        Schema.String.annotate({ description: 'The file to upload and convert' }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({ description: 'The text of a Swagger 2.0 definition to convert' }),
      ),
      validate: Schema.optionalKey(Schema.Literal('on')),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getStatusHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Unknown),
})

export const getValidateHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))) }),
  ),
  response: Schema.toStandardSchemaV1(ValidationResultSchema),
})

export const postValidateHandler = defineHandler({
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      filename: Schema.optionalKey(
        Schema.String.annotate({ description: 'The file to upload and validate' }),
      ),
      source: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The text of an OpenAPI 3.0.x definition to validate',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ValidationResultSchema),
})
