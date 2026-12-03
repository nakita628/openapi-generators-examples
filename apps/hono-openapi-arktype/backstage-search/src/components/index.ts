import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string' }),
  request: type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const JsonObjectSchema = type({})
  .narrow((data) => Object.values(data).every((value) => type('unknown').allows(value)))
  .configure({ ref: 'JsonObject' })

export type JsonObject = typeof JsonObjectSchema.infer

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: resolver(ErrorSchema) } },
}
