import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServerExceptionSchema,
  ConflictExceptionSchema,
  StartDataSourceSyncJobResponseSchema,
  StartDataSourceSyncJobRequestSchema,
  ResourceInUseExceptionSchema,
} from '../components'

export const xAmzTargetAwsKendraFrontendServiceStartDataSourceSyncJobHandler = new Hono().post(
  '/#X-Amz-Target=AWSKendraFrontendService.StartDataSourceSyncJob',
  describeRoute({
    operationId: 'StartDataSourceSyncJob',
    description:
      'Starts a synchronization job for a data source connector. If a synchronization job is already in progress, Amazon Kendra returns a <code>ResourceInUseException</code> exception.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartDataSourceSyncJobResponseSchema) } },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ResourceInUseException',
        content: { 'application/json': { schema: resolver(ResourceInUseExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '486': {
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
      'x-amz-target': "'AWSKendraFrontendService.StartDataSourceSyncJob'",
    }),
  ),
  validator('json', StartDataSourceSyncJobRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
