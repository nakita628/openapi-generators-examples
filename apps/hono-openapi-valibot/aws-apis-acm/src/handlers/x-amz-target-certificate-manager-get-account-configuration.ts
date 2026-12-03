import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('CertificateManager.GetAccountConfiguration'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
