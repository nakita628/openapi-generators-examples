import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('AWSGlue.GetClassifiers'),
    }),
  ),
  validator('json', GetClassifiersRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
