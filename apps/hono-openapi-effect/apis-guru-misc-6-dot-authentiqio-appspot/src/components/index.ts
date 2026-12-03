import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const AuthentiqIDSchema = Schema.Struct({
  devtoken: Schema.optionalKey(
    Schema.String.annotate({ description: 'device token for push messages' }),
  ),
  sub: Schema.String.annotate({ description: 'UUID and public signing key' }),
})
  .annotate({ description: 'Authentiq ID in JWT format, self-signed.\n' })
  .annotate({ identifier: 'AuthentiqID' })

export type AuthentiqID = Schema.Schema.Type<typeof AuthentiqIDSchema>

export const ClaimsSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  phone: Schema.optionalKey(Schema.String.annotate({ description: '' })),
  scope: Schema.String.annotate({ description: 'claim scope' }),
  sub: Schema.String.annotate({ description: 'UUID' }),
  type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
})
  .annotate({ description: 'Claim in JWT format, self- or issuer-signed. \n' })
  .annotate({ identifier: 'Claims' })

export type Claims = Schema.Schema.Type<typeof ClaimsSchema>

export const ErrorSchema = Schema.Struct({
  detail: Schema.optionalKey(Schema.String),
  error: Schema.Number.check(Schema.isInt()),
  title: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'unique uri for this error' })),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PushTokenSchema = Schema.Struct({
  aud: Schema.String.annotate({ description: 'audience (URI)' }),
  exp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iat: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  iss: Schema.String.annotate({ description: 'issuer (URI)' }),
  nbf: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sub: Schema.String.annotate({ description: 'UUID and public signing key' }),
})
  .annotate({ description: 'PushToken in JWT format, self-signed. \n' })
  .annotate({ identifier: 'PushToken' })

export type PushToken = Schema.Schema.Type<typeof PushTokenSchema>

export const JobIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const PKParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const AuthentiqIDRequestBody = {
  content: {
    'application/jwt': { schema: resolver(Schema.toStandardSchemaV1(AuthentiqIDSchema)) },
  },
  description: 'Authentiq ID to register',
  required: true,
}

export const ErrorResponseResponse = {
  content: { '*/*': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Error response',
}
