import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ElasticBeanstalkServiceExceptionSchema,
  DescribeEnvironmentManagedActionHistoryResultSchema,
} from '../components'

export const actionDescribeEnvironmentManagedActionHistoryHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentManagedActionHistory',
    describeRoute({
      operationId: 'GET_DescribeEnvironmentManagedActionHistory',
      description: "Lists an environment's completed and failed managed actions.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeEnvironmentManagedActionHistoryResultSchema) },
          },
        },
        '480': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        EnvironmentId: z.string().exactOptional(),
        EnvironmentName: z.string().min(4).max(40).exactOptional(),
        NextToken: z.string().exactOptional(),
        MaxItems: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(100),
          )
          .exactOptional(),
        Action: z.literal('DescribeEnvironmentManagedActionHistory'),
        Version: z.literal('2010-12-01'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/#Action=DescribeEnvironmentManagedActionHistory',
    describeRoute({
      operationId: 'POST_DescribeEnvironmentManagedActionHistory',
      description: "Lists an environment's completed and failed managed actions.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeEnvironmentManagedActionHistoryResultSchema) },
          },
        },
        '480': {
          description: 'ElasticBeanstalkServiceException',
          content: { 'text/xml': { schema: resolver(ElasticBeanstalkServiceExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        MaxItems: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        Action: z.literal('DescribeEnvironmentManagedActionHistory'),
        Version: z.literal('2010-12-01'),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
