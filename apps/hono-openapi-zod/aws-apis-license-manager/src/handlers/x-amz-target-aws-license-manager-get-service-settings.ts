import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSLicenseManager.GetServiceSettings'),
    }),
  ),
  validator('json', GetServiceSettingsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
