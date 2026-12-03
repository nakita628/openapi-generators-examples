import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  InternalServerExceptionSchema,
  DescribeDataSourcesOutputSchema,
  DescribeDataSourcesInputSchema,
} from '../components'

export const xAmzTargetAmazonMl20141212DescribeDataSourcesHandler = new Hono().post(
  '/#X-Amz-Target=AmazonML_20141212.DescribeDataSources',
  describeRoute({
    operationId: 'DescribeDataSources',
    description:
      'Returns a list of <code>DataSource</code> that match the search criteria in the request.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeDataSourcesOutputSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
      },
    },
  }),
  validator('query', type({ 'Limit?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'AmazonML_20141212.DescribeDataSources'",
    }),
  ),
  validator('json', DescribeDataSourcesInputSchema),
  (c) => { throw new Error('Not implemented') },
)
