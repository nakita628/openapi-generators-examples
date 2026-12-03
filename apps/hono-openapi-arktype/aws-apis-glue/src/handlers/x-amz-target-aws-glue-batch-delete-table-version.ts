import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  BatchDeleteTableVersionResponseSchema,
  BatchDeleteTableVersionRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueBatchDeleteTableVersionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchDeleteTableVersion',
  describeRoute({
    operationId: 'BatchDeleteTableVersion',
    description: 'Deletes a specified batch of versions of a table.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(BatchDeleteTableVersionResponseSchema) },
        },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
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
      'x-amz-target': "'AWSGlue.BatchDeleteTableVersion'",
    }),
  ),
  validator('json', BatchDeleteTableVersionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
