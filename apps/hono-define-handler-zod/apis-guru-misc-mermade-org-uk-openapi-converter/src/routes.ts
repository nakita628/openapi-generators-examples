import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ValidationResultSchema = z.object({ openapi: z.string() })

export type ValidationResult = z.infer<typeof ValidationResultSchema>

export const getBadgeHandler = defineHandler({ query: z.object({ url: z.url() }) })

export const getConvertHandler = defineHandler({
  query: z.object({ url: z.url() }),
  response: z.any(),
})

export const postConvertHandler = defineHandler({
  form: z.object({
    filename: z.string().meta({ description: 'The file to upload and convert' }).exactOptional(),
    source: z
      .string()
      .meta({ description: 'The text of a Swagger 2.0 definition to convert' })
      .exactOptional(),
    validate: z.literal('on').exactOptional(),
  }),
  response: z.any(),
})

export const getStatusHandler = defineHandler({ response: z.any() })

export const getValidateHandler = defineHandler({
  query: z.object({ url: z.url() }),
  response: ValidationResultSchema,
})

export const postValidateHandler = defineHandler({
  form: z.object({
    filename: z.string().meta({ description: 'The file to upload and validate' }).exactOptional(),
    source: z
      .string()
      .meta({ description: 'The text of an OpenAPI 3.0.x definition to validate' })
      .exactOptional(),
  }),
  response: ValidationResultSchema,
})
