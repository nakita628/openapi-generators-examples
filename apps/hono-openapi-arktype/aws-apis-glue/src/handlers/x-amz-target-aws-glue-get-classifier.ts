import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  GetClassifierResponseSchema,
  GetClassifierRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetClassifierHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetClassifier',
  describeRoute({
    operationId: 'GetClassifier',
    description: 'Retrieve a classifier by name.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetClassifierResponseSchema) } },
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
      'x-amz-target': "'AWSGlue.GetClassifier'",
    }),
  ),
  validator('json', GetClassifierRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
