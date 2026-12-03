import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  ConcurrentRunsExceededExceptionSchema,
  StartWorkflowRunResponseSchema,
  StartWorkflowRunRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueStartWorkflowRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartWorkflowRun',
  describeRoute({
    operationId: 'StartWorkflowRun',
    description: 'Starts a new run of the specified workflow.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartWorkflowRunResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '484': {
        description: 'ResourceNumberLimitExceededException',
        content: {
          'application/json': { schema: resolver(ResourceNumberLimitExceededExceptionSchema) },
        },
      },
      '485': {
        description: 'ConcurrentRunsExceededException',
        content: {
          'application/json': { schema: resolver(ConcurrentRunsExceededExceptionSchema) },
        },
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
      'x-amz-target': "'AWSGlue.StartWorkflowRun'",
    }),
  ),
  validator('json', StartWorkflowRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
