import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const CertificateRequestSchema = z.object({
  beneficiaryId: z.string().exactOptional(),
  mobile: z.string().exactOptional(),
})

export type CertificateRequest = z.infer<typeof CertificateRequestSchema>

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

export const postPdfCertificateHandler = defineHandler({ json: CertificateRequestSchema })
