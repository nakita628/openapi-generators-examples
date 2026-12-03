import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const ErrorSchema = z
  .object({
    error: z.object({ name: z.string(), message: z.string() }),
    request: z.object({ method: z.string(), url: z.string() }),
    response: z.object({ statusCode: z.number() }),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const JsonObjectSchema = z
  .looseObject({})
  .refine((val) => Object.values(val).every((value) => z.any().safeParse(value).success))
  .meta({ ref: 'JsonObject' })

export type JsonObject = z.infer<typeof JsonObjectSchema>

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: resolver(ErrorSchema) } },
}
