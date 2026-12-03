import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      'x-amz-target': "'ElasticMapReduce.ListReleaseLabels'",
    }),
  ),
  validator('json', ListReleaseLabelsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
