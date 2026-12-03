import { type } from 'arktype'

export const ErrorSchema = type({
  error: type({ name: 'string', message: 'string' }),
  request: type({ method: 'string', url: 'string' }),
  response: type({ statusCode: 'number' }),
})

export type Error = typeof ErrorSchema.infer

export const JsonObjectSchema = type({}).narrow((data) =>
  Object.values(data).every((value) => type('unknown').allows(value)),
)

export type JsonObject = typeof JsonObjectSchema.infer

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}
