import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  InvalidArnExceptionSchema,
  RenewCertificateRequestSchema,
} from '../components'

export const xAmzTargetCertificateManagerRenewCertificateHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.RenewCertificate',
  describeRoute({
    operationId: 'RenewCertificate',
    description:
      'Renews an eligible ACM certificate. At this time, only exported private certificates can be renewed with this operation. In order to renew your Amazon Web Services Private CA certificates with ACM, you must first <a href="https://docs.aws.amazon.com/privateca/latest/userguide/PcaPermissions.html">grant the ACM service principal permission to do so</a>. For more information, see <a href="https://docs.aws.amazon.com/acm/latest/userguide/manual-renewal.html">Testing Managed Renewal</a> in the ACM User Guide.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidArnException',
        content: { 'application/json': { schema: resolver(InvalidArnExceptionSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'CertificateManager.RenewCertificate'",
    }),
  ),
  validator('json', RenewCertificateRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
