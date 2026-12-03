import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ListEndpointsOutputSchema, ListEndpointsInputSchema } from '../components'

export const xAmzTargetSageMakerListEndpointsHandler = new Hono().post(
  '/#X-Amz-Target=SageMaker.ListEndpoints',
  describeRoute({
    operationId: 'ListEndpoints',
    description: 'Lists endpoints.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListEndpointsOutputSchema) } },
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
      'x-amz-target': v.literal('SageMaker.ListEndpoints'),
    }),
  ),
  validator('json', ListEndpointsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
