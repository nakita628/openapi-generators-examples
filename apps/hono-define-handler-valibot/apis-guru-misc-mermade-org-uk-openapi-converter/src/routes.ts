import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ValidationResultSchema = v.object({ openapi: v.string() })

export type ValidationResult = v.InferOutput<typeof ValidationResultSchema>

export const getBadgeHandler = defineHandler({
  query: v.object({ url: v.pipe(v.string(), v.url()) }),
})

export const getConvertHandler = defineHandler({
  query: v.object({ url: v.pipe(v.string(), v.url()) }),
  response: v.any(),
})

export const postConvertHandler = defineHandler({
  form: v.partial(
    v.object({
      filename: v.pipe(v.string(), v.description('The file to upload and convert')),
      source: v.pipe(v.string(), v.description('The text of a Swagger 2.0 definition to convert')),
      validate: v.literal('on'),
    }),
  ),
  response: v.any(),
})

export const getStatusHandler = defineHandler({ response: v.any() })

export const getValidateHandler = defineHandler({
  query: v.object({ url: v.pipe(v.string(), v.url()) }),
  response: ValidationResultSchema,
})

export const postValidateHandler = defineHandler({
  form: v.partial(
    v.object({
      filename: v.pipe(v.string(), v.description('The file to upload and validate')),
      source: v.pipe(
        v.string(),
        v.description('The text of an OpenAPI 3.0.x definition to validate'),
      ),
    }),
  ),
  response: ValidationResultSchema,
})
