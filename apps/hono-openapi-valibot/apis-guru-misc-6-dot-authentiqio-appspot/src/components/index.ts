import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AuthentiqIDSchema = v.pipe(
  v.pipe(
    v.object({
      devtoken: v.optional(v.pipe(v.string(), v.description('device token for push messages'))),
      sub: v.pipe(v.string(), v.description('UUID and public signing key')),
    }),
    v.description('Authentiq ID in JWT format, self-signed.\n'),
  ),
  v.metadata({ ref: 'AuthentiqID' }),
)

export type AuthentiqID = v.InferOutput<typeof AuthentiqIDSchema>

export const ClaimsSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.optional(v.pipe(v.string(), v.description(''))),
      phone: v.optional(v.pipe(v.string(), v.description(''))),
      scope: v.pipe(v.string(), v.description('claim scope')),
      sub: v.pipe(v.string(), v.description('UUID')),
      type: v.optional(v.pipe(v.string(), v.description(''))),
    }),
    v.description('Claim in JWT format, self- or issuer-signed. \n'),
  ),
  v.metadata({ ref: 'Claims' }),
)

export type Claims = v.InferOutput<typeof ClaimsSchema>

export const ErrorSchema = v.pipe(
  v.object({
    detail: v.optional(v.string()),
    error: v.pipe(v.number(), v.integer()),
    title: v.optional(v.string()),
    type: v.optional(v.pipe(v.string(), v.description('unique uri for this error'))),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PushTokenSchema = v.pipe(
  v.pipe(
    v.object({
      aud: v.pipe(v.string(), v.description('audience (URI)')),
      exp: v.optional(v.pipe(v.number(), v.integer())),
      iat: v.optional(v.pipe(v.number(), v.integer())),
      iss: v.pipe(v.string(), v.description('issuer (URI)')),
      nbf: v.optional(v.pipe(v.number(), v.integer())),
      sub: v.pipe(v.string(), v.description('UUID and public signing key')),
    }),
    v.description('PushToken in JWT format, self-signed. \n'),
  ),
  v.metadata({ ref: 'PushToken' }),
)

export type PushToken = v.InferOutput<typeof PushTokenSchema>

export const JobIDParamsSchema = resolver(v.string())
export const PKParamsSchema = resolver(v.string())

export const AuthentiqIDRequestBody = {
  content: { 'application/jwt': { schema: resolver(AuthentiqIDSchema) } },
  description: 'Authentiq ID to register',
  required: true,
}

export const ErrorResponseResponse = {
  content: { '*/*': { schema: resolver(ErrorSchema) } },
  description: 'Error response',
}
