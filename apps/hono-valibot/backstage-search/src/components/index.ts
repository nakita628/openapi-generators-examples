import * as v from 'valibot'

export const ErrorSchema = v.object({
  error: v.object({ name: v.string(), message: v.string() }),
  request: v.object({ method: v.string(), url: v.string() }),
  response: v.object({ statusCode: v.number() }),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const JsonObjectSchema = v.pipe(
  v.partial(v.looseObject({})),
  v.check((input) => Object.values(input).every((value) => v.safeParse(v.any(), value).success)),
)

export type JsonObject = v.InferOutput<typeof JsonObjectSchema>

export const JWTSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }

export const ErrorResponseResponse = {
  description: 'An error response from the backend.',
  content: { 'application/json; charset=utf-8': { schema: ErrorSchema } },
}
