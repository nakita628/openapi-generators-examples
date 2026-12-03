import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ValidationResultSchema = type({ openapi: 'string' })

export type ValidationResult = typeof ValidationResultSchema.infer

export const getBadgeHandler = defineHandler({
  query: { '~standard': type({ url: 'string.url' })['~standard'] },
})

export const getConvertHandler = defineHandler({
  query: { '~standard': type({ url: 'string.url' })['~standard'] },
  response: { '~standard': type('unknown')['~standard'] },
})

export const postConvertHandler = defineHandler({
  form: {
    '~standard': type({
      'filename?': type('string').describe('The file to upload and convert'),
      'source?': type('string').describe('The text of a Swagger 2.0 definition to convert'),
      'validate?': "'on'",
    })['~standard'],
  },
  response: { '~standard': type('unknown')['~standard'] },
})

export const getStatusHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getValidateHandler = defineHandler({
  query: { '~standard': type({ url: 'string.url' })['~standard'] },
  response: { '~standard': ValidationResultSchema['~standard'] },
})

export const postValidateHandler = defineHandler({
  form: {
    '~standard': type({
      'filename?': type('string').describe('The file to upload and validate'),
      'source?': type('string').describe('The text of an OpenAPI 3.0.x definition to validate'),
    })['~standard'],
  },
  response: { '~standard': ValidationResultSchema['~standard'] },
})
