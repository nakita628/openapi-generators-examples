import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const CertificateRequestSchema = Schema.Struct({
  beneficiaryId: Schema.optionalKey(Schema.String),
  mobile: Schema.optionalKey(Schema.String),
})

export type CertificateRequest = Schema.Schema.Type<typeof CertificateRequestSchema>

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

export const postPdfCertificateHandler = defineHandler({
  json: Schema.toStandardSchemaV1(CertificateRequestSchema),
})
