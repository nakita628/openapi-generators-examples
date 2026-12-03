import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('ElasticMapReduce.DescribeSecurityConfiguration'),
    }),
  ),
  validator('json', DescribeSecurityConfigurationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
