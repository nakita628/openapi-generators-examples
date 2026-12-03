import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerExceptionSchema,
  InvalidRequestExceptionSchema,
  DescribeSecurityConfigurationOutputSchema,
  DescribeSecurityConfigurationInputSchema,
} from '../components'

export const xAmzTargetElasticMapReduceDescribeSecurityConfigurationHandler = new Hono().post(
  '/#X-Amz-Target=ElasticMapReduce.DescribeSecurityConfiguration',
  describeRoute({
    operationId: 'DescribeSecurityConfiguration',
    description:
      'Provides the details of a security configuration by returning the configuration JSON.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DescribeSecurityConfigurationOutputSchema) },
        },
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
      'x-amz-target': "'ElasticMapReduce.DescribeSecurityConfiguration'",
    }),
  ),
  validator('json', DescribeSecurityConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
