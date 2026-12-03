import { Elysia, t } from 'elysia'
import { CertificateRequestSchema } from '../../components/schemas'
import { PdfModel } from './model'

export const pdf = new Elysia()
  .model({ CertificateRequest: CertificateRequestSchema })
  .post('/pdf/certificate', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CertificateRequest',
    response: { 400: t.Void() },
    detail: {
      tags: ['certificate'],
      summary: 'Download the certificate in pdf format',
      operationId: 'getCertificatePdf',
      security: [{ cert_auth: ['read:cert'] }],
    },
  })
