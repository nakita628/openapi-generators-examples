import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  ListLicenseVersionsResponseSchema,
  ListLicenseVersionsRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerListLicenseVersionsHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListLicenseVersions',
  describeRoute({
    operationId: 'ListLicenseVersions',
    description: 'Lists all versions of the specified license.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListLicenseVersionsResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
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
      '484': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSLicenseManager.ListLicenseVersions'),
    }),
  ),
  validator('json', ListLicenseVersionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
