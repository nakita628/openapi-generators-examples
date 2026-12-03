import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  InvalidArnExceptionSchema,
  InvalidStateExceptionSchema,
  GetCertificateAuthorityCertificateResponseSchema,
  GetCertificateAuthorityCertificateRequestSchema,
} from '../components'

export const xAmzTargetAcmPrivateCaGetCertificateAuthorityCertificateHandler = new Hono().post(
  '/#X-Amz-Target=ACMPrivateCA.GetCertificateAuthorityCertificate',
  describeRoute({
    operationId: 'GetCertificateAuthorityCertificate',
    description:
      'Retrieves the certificate and certificate chain for your private certificate authority (CA) or one that has been shared with you. Both the certificate and the chain are base64 PEM-encoded. The chain does not include the CA certificate. Each certificate in the chain signs the one before it. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(GetCertificateAuthorityCertificateResponseSchema),
          },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidStateException',
        content: { 'application/json': { schema: resolver(InvalidStateExceptionSchema) } },
      },
      '482': {
        description: 'InvalidArnException',
        content: { 'application/json': { schema: resolver(InvalidArnExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ACMPrivateCA.GetCertificateAuthorityCertificate'),
    }),
  ),
  validator('json', GetCertificateAuthorityCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
