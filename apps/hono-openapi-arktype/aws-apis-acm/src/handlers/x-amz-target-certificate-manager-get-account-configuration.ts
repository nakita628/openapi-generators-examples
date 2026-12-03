import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  GetAccountConfigurationResponseSchema,
} from '../components'

export const xAmzTargetCertificateManagerGetAccountConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=CertificateManager.GetAccountConfiguration',
  describeRoute({
    operationId: 'GetAccountConfiguration',
    description:
      'Returns the account configuration options associated with an Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetAccountConfigurationResponseSchema) },
        },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': "'CertificateManager.GetAccountConfiguration'",
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
