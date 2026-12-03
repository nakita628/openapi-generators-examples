import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  AlreadyExistsExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  GlueEncryptionExceptionSchema,
  CreateDatabaseResponseSchema,
  CreateDatabaseRequestSchema,
  ConcurrentModificationExceptionSchema,
  FederatedResourceAlreadyExistsExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueCreateDatabaseHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.CreateDatabase',
  describeRoute({
    operationId: 'CreateDatabase',
    description: 'Creates a new database in a Data Catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateDatabaseResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'AlreadyExistsException',
        content: { 'application/json': { schema: resolver(AlreadyExistsExceptionSchema) } },
      },
      '482': {
        description: 'ResourceNumberLimitExceededException',
        content: {
          'application/json': { schema: resolver(ResourceNumberLimitExceededExceptionSchema) },
        },
      },
      '483': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '484': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '485': {
        description: 'GlueEncryptionException',
        content: { 'application/json': { schema: resolver(GlueEncryptionExceptionSchema) } },
      },
      '486': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '487': {
        description: 'FederatedResourceAlreadyExistsException',
        content: {
          'application/json': { schema: resolver(FederatedResourceAlreadyExistsExceptionSchema) },
        },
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
      'x-amz-target': v.literal('AWSGlue.CreateDatabase'),
    }),
  ),
  validator('json', CreateDatabaseRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
