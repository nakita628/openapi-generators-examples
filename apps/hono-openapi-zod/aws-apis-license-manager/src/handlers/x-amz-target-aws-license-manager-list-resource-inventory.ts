import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidParameterValueExceptionSchema,
  AuthorizationExceptionSchema,
  AccessDeniedExceptionSchema,
  RateLimitExceededExceptionSchema,
  ServerInternalExceptionSchema,
  FilterLimitExceededExceptionSchema,
  ListResourceInventoryResponseSchema,
  ListResourceInventoryRequestSchema,
  FailedDependencyExceptionSchema,
} from '../components'

export const xAmzTargetAwsLicenseManagerListResourceInventoryHandler = new Hono().post(
  '/#X-Amz-Target=AWSLicenseManager.ListResourceInventory',
  describeRoute({
    operationId: 'ListResourceInventory',
    description: 'Lists resources managed using Systems Manager inventory.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListResourceInventoryResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterValueException',
        content: { 'application/json': { schema: resolver(InvalidParameterValueExceptionSchema) } },
      },
      '481': {
        description: 'ServerInternalException',
        content: { 'application/json': { schema: resolver(ServerInternalExceptionSchema) } },
      },
      '482': {
        description: 'FilterLimitExceededException',
        content: { 'application/json': { schema: resolver(FilterLimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'FailedDependencyException',
        content: { 'application/json': { schema: resolver(FailedDependencyExceptionSchema) } },
      },
      '484': {
        description: 'AuthorizationException',
        content: { 'application/json': { schema: resolver(AuthorizationExceptionSchema) } },
      },
      '485': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '486': {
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
      'x-amz-target': z.literal('AWSLicenseManager.ListResourceInventory'),
    }),
  ),
  validator('json', ListResourceInventoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
