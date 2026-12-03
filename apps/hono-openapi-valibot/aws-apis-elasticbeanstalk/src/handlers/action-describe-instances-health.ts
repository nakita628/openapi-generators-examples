import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ElasticBeanstalkServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  DescribeInstancesHealthResultSchema,
  InstancesHealthAttributeSchema,
} from '../components'

export const actionDescribeInstancesHealthHandler = new Hono()
  .get(
    '/#Action=DescribeInstancesHealth',
    describeRoute({
      operationId: 'GET_DescribeInstancesHealth',
      description:
        'Retrieves detailed information about the health of instances in your AWS Elastic Beanstalk. This operation requires <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html">enhanced health reporting</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeInstancesHealthResultSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'text/xml': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        EnvironmentName: v.optional(v.pipe(v.string(), v.minCodePoints(4), v.maxCodePoints(40))),
        EnvironmentId: v.optional(v.string()),
        AttributeNames: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(InstancesHealthAttributeSchema),
          ),
        ),
        NextToken: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100))),
        Action: v.literal('DescribeInstancesHealth'),
        Version: v.literal('2010-12-01'),
      }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeInstancesHealth',
    describeRoute({
      operationId: 'POST_DescribeInstancesHealth',
      description:
        'Retrieves detailed information about the health of instances in your AWS Elastic Beanstalk. This operation requires <a href="https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced.html">enhanced health reporting</a>.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeInstancesHealthResultSchema) } },
        },
        '480': {
          description: 'InvalidRequestException',
          content: { 'text/xml': { schema: resolver(InvalidRequestExceptionSchema) } },
        },
        '481': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DescribeInstancesHealth'), Version: v.literal('2010-12-01') }),
    ),
    validator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
