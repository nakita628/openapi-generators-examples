import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AuthentiqIDSchema = type({
  'devtoken?': type('string').describe('device token for push messages'),
  sub: type('string').describe('UUID and public signing key'),
})
  .describe('Authentiq ID in JWT format, self-signed.\n')
  .configure({ ref: 'AuthentiqID' })

export type AuthentiqID = typeof AuthentiqIDSchema.infer

export const ClaimsSchema = type({
  'email?': type('string').describe(''),
  'phone?': type('string').describe(''),
  scope: type('string').describe('claim scope'),
  sub: type('string').describe('UUID'),
  'type?': type('string').describe(''),
})
  .describe('Claim in JWT format, self- or issuer-signed. \n')
  .configure({ ref: 'Claims' })

export type Claims = typeof ClaimsSchema.infer

export const ErrorSchema = type({
  'detail?': 'string',
  error: 'number.integer',
  'title?': 'string',
  'type?': type('string').describe('unique uri for this error'),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const PushTokenSchema = type({
  aud: type('string').describe('audience (URI)'),
  'exp?': 'number.integer',
  'iat?': 'number.integer',
  iss: type('string').describe('issuer (URI)'),
  'nbf?': 'number.integer',
  sub: type('string').describe('UUID and public signing key'),
})
  .describe('PushToken in JWT format, self-signed. \n')
  .configure({ ref: 'PushToken' })

export type PushToken = typeof PushTokenSchema.infer

export const JobIDParamsSchema = resolver(type('string'))
export const PKParamsSchema = resolver(type('string'))

export const AuthentiqIDRequestBody = {
  content: { 'application/jwt': { schema: resolver(AuthentiqIDSchema) } },
  description: 'Authentiq ID to register',
  required: true,
}

export const ErrorResponseResponse = {
  content: { '*/*': { schema: resolver(ErrorSchema) } },
  description: 'Error response',
}
