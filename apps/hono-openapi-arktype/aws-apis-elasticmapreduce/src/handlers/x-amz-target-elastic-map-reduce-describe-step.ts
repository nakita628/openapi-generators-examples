import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  DescribeStepOutputSchema,
  DescribeStepInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceDescribeStepHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeStep',
  describeRoute({
    operationId: 'DescribeStep',
    description: 'Provides more detail about the cluster step.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DescribeStepOutputSchema) } },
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
      'x-amz-target': "'ElasticMapReduce.DescribeStep'",
    }),
  ),
  validator('json', DescribeStepInputSchema),
  (c) => { throw new Error('Not implemented') },
)
