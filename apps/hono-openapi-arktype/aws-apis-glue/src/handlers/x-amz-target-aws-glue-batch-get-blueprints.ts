import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  BatchGetBlueprintsResponseSchema,
  BatchGetBlueprintsRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueBatchGetBlueprintsHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.BatchGetBlueprints',
  describeRoute({
    operationId: 'BatchGetBlueprints',
    description: 'Retrieves information about a list of blueprints.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(BatchGetBlueprintsResponseSchema) } },
      },
      '480': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '482': {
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
      'x-amz-target': "'AWSGlue.BatchGetBlueprints'",
    }),
  ),
  validator('json', BatchGetBlueprintsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
