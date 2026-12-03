import { t } from 'elysia'

export const AuthentiqIDSchema = t.Object(
  {
    devtoken: t.Optional(t.String({ description: 'device token for push messages' })),
    sub: t.String({ description: 'UUID and public signing key' }),
  },
  { description: 'Authentiq ID in JWT format, self-signed.\n' },
)

export const ClaimsSchema = t.Object(
  {
    email: t.Optional(t.String({ description: '' })),
    phone: t.Optional(t.String({ description: '' })),
    scope: t.String({ description: 'claim scope' }),
    sub: t.String({ description: 'UUID' }),
    type: t.Optional(t.String({ description: '' })),
  },
  { description: 'Claim in JWT format, self- or issuer-signed. \n' },
)

export const ErrorSchema = t.Object({
  detail: t.Optional(t.String()),
  error: t.Integer({ maximum: 9007199254740991 }),
  title: t.Optional(t.String()),
  type: t.Optional(t.String({ description: 'unique uri for this error' })),
})

export const PushTokenSchema = t.Object(
  {
    aud: t.String({ description: 'audience (URI)' }),
    exp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    iat: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    iss: t.String({ description: 'issuer (URI)' }),
    nbf: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sub: t.String({ description: 'UUID and public signing key' }),
  },
  { description: 'PushToken in JWT format, self-signed. \n' },
)
