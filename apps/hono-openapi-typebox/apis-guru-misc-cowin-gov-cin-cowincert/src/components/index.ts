import { Type, type Static } from 'typebox'

export const CertificateRequestSchema = Type.Object(
  { beneficiaryId: Type.Optional(Type.String()), mobile: Type.Optional(Type.String()) },
  { ref: 'CertificateRequest' },
)

export type CertificateRequest = Static<typeof CertificateRequestSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'Authorization', type: 'apiKey' }
export const CertAuthSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://divoc.cowin.gov.in/realms/divoc/protocol/openid-connect/auth',
      scopes: { 'read:cert': 'read or download certificates' },
      tokenUrl: 'https://divoc.xiv.in/auth/realms/divoc/protocol/openid-connect/token',
    },
  },
  type: 'oauth2',
}
