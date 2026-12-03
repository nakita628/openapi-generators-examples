import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSLicenseManager.ListResourceInventory'",
    }),
  ),
  validator('json', ListResourceInventoryRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
