import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  DescribeStudioOutputSchema,
  DescribeStudioInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceDescribeStudioHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeStudio',
  describeRoute({
    operationId: 'DescribeStudio',
    description:
      'Returns details for the specified Amazon EMR Studio including ID, Name, VPC, Studio access URL, and so on.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeStudioOutputSchema) } },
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
      'x-amz-target': z.literal('ElasticMapReduce.DescribeStudio'),
    }),
  ),
  validator('json', DescribeStudioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
