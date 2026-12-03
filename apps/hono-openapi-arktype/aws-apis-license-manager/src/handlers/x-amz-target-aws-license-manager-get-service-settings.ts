import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  GetServiceSettingsResponseSchema,
  GetServiceSettingsRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerGetServiceSettingsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.GetServiceSettings',
  describeRoute({
    operationId: 'GetServiceSettings',
    description: 'Gets the License Manager settings for the current Region.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetServiceSettingsResponseSchema) } },
      },
      '480': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
      },
      '481': {
        description: 'AuthorizationException',
        content: { 'application/json': { schema: resolver(AuthorizationExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'RateLimitExceededException',
        content: { 'application/json': { schema: resolver(RateLimitExceededExceptionSchema) } },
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
      'x-amz-target': "'AWSLicenseManager.GetServiceSettings'",
    }),
  ),
  validator('json', GetServiceSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
