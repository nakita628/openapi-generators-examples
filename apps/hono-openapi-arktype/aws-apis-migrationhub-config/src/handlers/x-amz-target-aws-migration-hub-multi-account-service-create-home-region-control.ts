import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  CreateHomeRegionControlResultSchema,
  CreateHomeRegionControlRequestSchema,
  InternalServerErrorSchema,
  ServiceUnavailableExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  DryRunOperationSchema,
  InvalidInputExceptionSchema,
} from '../components'

export const xAmzTargetAwsMigrationHubMultiAccountServiceCreateHomeRegionControlHandler =
  new Hono().post(
    '/#X-Amz-Target=AWSMigrationHubMultiAccountService.CreateHomeRegionControl',
    describeRoute({
      operationId: 'CreateHomeRegionControl',
      description: 'This API sets up the home region for the calling account only.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(CreateHomeRegionControlResultSchema) },
          },
        },
        '480': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
        },
        '481': {
          description: 'ServiceUnavailableException',
          content: { 'application/json': { schema: resolver(ServiceUnavailableExceptionSchema) } },
        },
        '482': {
          description: 'AccessDeniedException',
          content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
        },
        '483': {
          description: 'ThrottlingException',
          content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
        },
        '484': {
          description: 'DryRunOperation',
          content: { 'application/json': { schema: resolver(DryRunOperationSchema) } },
        },
        '485': {
          description: 'InvalidInputException',
          content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
        'x-amz-target': "'AWSMigrationHubMultiAccountService.CreateHomeRegionControl'",
      }),
    ),
    validator('json', CreateHomeRegionControlRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
