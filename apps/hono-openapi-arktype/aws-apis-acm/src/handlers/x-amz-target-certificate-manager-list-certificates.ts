import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ListCertificatesResponseSchema,
  ListCertificatesRequestSchema,
  InvalidArgsExceptionSchema,
  ValidationExceptionSchema,
} from '../components'

export const xAmzTargetCertificateManagerListCertificatesHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.ListCertificates',
  describeRoute({
    operationId: 'ListCertificates',
    description:
      'Retrieves a list of certificate ARNs and domain names. You can request that only certificates that match a specific status be listed. You can also filter by specific attributes of the certificate. Default filtering returns only <code>RSA_2048</code> certificates. For more information, see <a>Filters</a>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListCertificatesResponseSchema) } },
      },
      '480': {
        description: 'InvalidArgsException',
        content: { 'application/json': { schema: resolver(InvalidArgsExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxItems?': 'string', 'NextToken?': 'string' })),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CertificateManager.ListCertificates'",
    }),
  ),
  validator('json', ListCertificatesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
