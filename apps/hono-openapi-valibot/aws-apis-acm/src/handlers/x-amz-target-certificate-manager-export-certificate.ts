import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InvalidArnExceptionSchema,
  ExportCertificateResponseSchema,
  ExportCertificateRequestSchema,
  RequestInProgressExceptionSchema,
} from '../components'

export const xAmzTargetCertificateManagerExportCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.ExportCertificate',
  describeRoute({
    operationId: 'ExportCertificate',
    description:
      '<p>Exports a private certificate issued by a private certificate authority (CA) for use anywhere. The exported file contains the certificate, the certificate chain, and the encrypted private 2048-bit RSA key associated with the public key that is embedded in the certificate. For security, you must assign a passphrase for the private key when exporting it. </p> <p>For information about exporting and formatting a certificate using the ACM console or CLI, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/gs-acm-export-private.html">Export a Private Certificate</a>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ExportCertificateResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'RequestInProgressException',
        content: { 'application/json': { schema: resolver(RequestInProgressExceptionSchema) } },
      },
      '482': {
        description: 'InvalidArnException',
        content: { 'application/json': { schema: resolver(InvalidArnExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CertificateManager.ExportCertificate'),
    }),
  ),
  validator('json', ExportCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
