import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const getApiGetProfileHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{your-member-id}}'] }),
      ),
      service: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{service-identifier}}'] }),
      ),
    }),
  ),
})

export const getApiRequestTokenHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{your-member-id}}'] }),
      ),
      service: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['{{service-identifier}}'] }),
      ),
    }),
  ),
})
