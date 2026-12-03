import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  ListLicenseSpecificationsForResourceResponseSchema,
  ListLicenseSpecificationsForResourceRequestSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerListLicenseSpecificationsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSLicenseManager.ListLicenseSpecificationsForResource',
    describeRoute({
      operationId: 'ListLicenseSpecificationsForResource',
      description: 'Describes the license configurations for the specified resource.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(ListLicenseSpecificationsForResourceResponseSchema),
            },
          },
        },
        '480': {
          description: 'InvalidParameterValueException',
          content: {
            'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) },
          },
        },
        '481': {
          description: 'ServerInternalException',
          content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
        },
        '482': {
          description: 'AuthorizationException',
          content: { 'application/json': { schema: resolver(AuthorizationExceptionSchema) } },
        },
        '483': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '484': {
          description: 'RateLimitExceededException',
          content: { 'application/json': { schema: resolver(RateLimitExceededExceptionSchema) } },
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
        'x-amz-target': v.literal('AWSLicenseManager.ListLicenseSpecificationsForResource'),
      }),
    ),
    validator('json', ListLicenseSpecificationsForResourceRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
