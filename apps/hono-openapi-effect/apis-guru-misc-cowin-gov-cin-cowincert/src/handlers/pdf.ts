import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { CertificateRequestSchema } from '../components'

export const pdfHandler = new Hono().post(
  '/pdf/certificate',
  describeRoute({
    operationId: 'getCertificatePdf',
    responses: { '400': { content: {}, description: 'Bad request' } },
    security: [{ cert_auth: ['read:cert'] }],
    summary: 'Download the certificate in pdf format',
    tags: ['certificate'],
  }),
  validator('json', Schema.toStandardSchemaV1(CertificateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
