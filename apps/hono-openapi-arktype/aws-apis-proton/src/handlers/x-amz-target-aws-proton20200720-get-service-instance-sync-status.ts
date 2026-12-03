import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  ThrottlingExceptionSchema,
  ResourceNotFoundExceptionSchema,
  InternalServerExceptionSchema,
  GetServiceInstanceSyncStatusOutputSchema,
  GetServiceInstanceSyncStatusInputSchema,
} from '../components'

export const xAmzTargetAwsProton20200720GetServiceInstanceSyncStatusHandler = new Hono().post(
  '/#X-Amz-Target=AwsProton20200720.GetServiceInstanceSyncStatus',
  describeRoute({
    operationId: 'GetServiceInstanceSyncStatus',
    description: 'Get the status of the synced service instance.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(GetServiceInstanceSyncStatusOutputSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': "'AwsProton20200720.GetServiceInstanceSyncStatus'",
    }),
  ),
  validator('json', GetServiceInstanceSyncStatusInputSchema),
  (c) => { throw new Error('Not implemented') },
)
