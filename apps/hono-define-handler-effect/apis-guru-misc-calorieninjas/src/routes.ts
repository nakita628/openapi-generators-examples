import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const XApiKeySecurityScheme = { in: 'header', name: 'api_key', type: 'apiKey' }

export const getV1NutritionHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 1500, {
          expected: 'a string of at most 1500 characters',
        }),
      ),
    }),
  ),
})
