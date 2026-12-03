import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.DescribeStudio'),
    }),
  ),
  validator('json', DescribeStudioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
