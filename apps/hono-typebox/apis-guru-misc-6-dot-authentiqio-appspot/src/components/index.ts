import { Type, type Static } from 'typebox'

export const AuthentiqIDSchema = Type.Object(
  {
    devtoken: Type.Optional(Type.String({ description: 'device token for push messages' })),
    sub: Type.String({ description: 'UUID and public signing key' }),
  },
  { description: 'Authentiq ID in JWT format, self-signed.\n' },
)

export type AuthentiqID = Static<typeof AuthentiqIDSchema>

export const ClaimsSchema = Type.Object(
  {
    email: Type.Optional(Type.String({ description: '' })),
    phone: Type.Optional(Type.String({ description: '' })),
    scope: Type.String({ description: 'claim scope' }),
    sub: Type.String({ description: 'UUID' }),
    type: Type.Optional(Type.String({ description: '' })),
  },
  { description: 'Claim in JWT format, self- or issuer-signed. \n' },
)

export type Claims = Static<typeof ClaimsSchema>

export const ErrorSchema = Type.Object({
  detail: Type.Optional(Type.String()),
  error: Type.Integer(),
  title: Type.Optional(Type.String()),
  type: Type.Optional(Type.String({ description: 'unique uri for this error' })),
})

export type Error = Static<typeof ErrorSchema>

export const PushTokenSchema = Type.Object(
  {
    aud: Type.String({ description: 'audience (URI)' }),
    exp: Type.Optional(Type.Integer()),
    iat: Type.Optional(Type.Integer()),
    iss: Type.String({ description: 'issuer (URI)' }),
    nbf: Type.Optional(Type.Integer()),
    sub: Type.String({ description: 'UUID and public signing key' }),
  },
  { description: 'PushToken in JWT format, self-signed. \n' },
)

export type PushToken = Static<typeof PushTokenSchema>

export const JobIDParamsSchema = Type.String()
export const PKParamsSchema = Type.String()

export const AuthentiqIDRequestBody = {
  content: { 'application/jwt': { schema: AuthentiqIDSchema } },
  description: 'Authentiq ID to register',
  required: true,
}

export const ErrorResponseResponse = {
  content: { '*/*': { schema: ErrorSchema } },
  description: 'Error response',
}
