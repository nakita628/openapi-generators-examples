import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'ElasticMapReduce.DescribeStudio'",
    }),
  ),
  validator('json', DescribeStudioInputSchema),
  (c) => { throw new Error('Not implemented') },
)
