import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  ListReleaseLabelsOutputSchema,
  ListReleaseLabelsInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceListReleaseLabelsHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.ListReleaseLabels',
  describeRoute({
    operationId: 'ListReleaseLabels',
    description: 'Retrieves release labels of EMR services in the region where the API is called.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListReleaseLabelsOutputSchema) } },
      },
      '480': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
      'x-amz-target': v.literal('ElasticMapReduce.ListReleaseLabels'),
    }),
  ),
  validator('json', ListReleaseLabelsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
