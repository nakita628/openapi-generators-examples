import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const CertificateRequestSchema = type({
  'beneficiaryId?': 'string',
  'mobile?': 'string',
}).configure({ ref: 'CertificateRequest' })

export type CertificateRequest = typeof CertificateRequestSchema.infer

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
