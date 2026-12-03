import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('ElasticMapReduce.DescribeReleaseLabel'),
    }),
  ),
  validator('json', DescribeReleaseLabelInputSchema),
  (c) => { throw new Error('Not implemented') },
)
