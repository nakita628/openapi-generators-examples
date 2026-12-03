import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  DescribeReleaseLabelOutputSchema,
  DescribeReleaseLabelInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceDescribeReleaseLabelHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeReleaseLabel',
  describeRoute({
    operationId: 'DescribeReleaseLabel',
    description:
      'Provides EMR release label details, such as releases available the region where the API request is run, and the available applications for a specific EMR release label. Can also list EMR release versions that support a specified version of Spark.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeReleaseLabelOutputSchema) } },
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
      'x-amz-target': "'ElasticMapReduce.DescribeReleaseLabel'",
    }),
  ),
  validator('json', DescribeReleaseLabelInputSchema),
  (c) => { throw new Error('Not implemented') },
)
