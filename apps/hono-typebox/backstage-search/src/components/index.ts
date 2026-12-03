import { Type, type Static } from 'typebox'

export const ErrorSchema = Type.Object({
  error: Type.Object({ name: Type.String(), message: Type.String() }),
  request: Type.Object({ method: Type.String(), url: Type.String() }),
  response: Type.Object({ statusCode: Type.Number() }),
})

export type Error = Static<typeof ErrorSchema>

export const JsonObjectSchema = Type.Object({}, { additionalProperties: Type.Any() })

export type JsonObject = Static<typeof JsonObjectSchema>

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}
