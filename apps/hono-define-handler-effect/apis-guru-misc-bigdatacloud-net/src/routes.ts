import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getDataIpGeolocationFullHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['193.114.112.122'] })),
      localityLanguage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
      key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{API KEY}}'] })),
    }),
  ),
})

export const getDataIpGeolocationWithConfidenceHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ip: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['193.114.112.122'] })),
      localityLanguage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en'] })),
      key: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['{{API KEY}}'] })),
    }),
  ),
})
