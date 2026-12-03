import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  DeleteClassifierResponseSchema,
  DeleteClassifierRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueDeleteClassifierHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.DeleteClassifier',
  describeRoute({
    operationId: 'DeleteClassifier',
    description: 'Removes a classifier from the Data Catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteClassifierResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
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
      'x-amz-target': "'AWSGlue.DeleteClassifier'",
    }),
  ),
  validator('json', DeleteClassifierRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
