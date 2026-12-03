import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSGlue.GetClassifier'),
    }),
  ),
  validator('json', GetClassifierRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
