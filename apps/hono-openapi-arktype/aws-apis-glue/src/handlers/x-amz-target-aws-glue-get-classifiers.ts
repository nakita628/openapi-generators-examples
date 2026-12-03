import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  OperationTimeoutExceptionSchema,
  GetClassifiersResponseSchema,
  GetClassifiersRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueGetClassifiersHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.GetClassifiers',
  describeRoute({
    operationId: 'GetClassifiers',
    description: 'Lists all classifier objects in the Data Catalog.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetClassifiersResponseSchema) } },
      },
      '480': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AWSGlue.GetClassifiers'",
    }),
  ),
  validator('json', GetClassifiersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
