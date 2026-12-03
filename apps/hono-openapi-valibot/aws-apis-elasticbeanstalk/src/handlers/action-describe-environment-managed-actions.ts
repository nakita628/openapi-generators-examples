import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ElasticBeanstalkServiceExceptionSchema,
  DescribeEnvironmentManagedActionsResultSchema,
} from '../components'

export const actionDescribeEnvironmentManagedActionsHandler = new Hono()
  .get(
    '/#Action=DescribeEnvironmentManagedActions',
    describeRoute({
      operationId: 'GET_DescribeEnvironmentManagedActions',
      description: "Lists an environment's upcoming and in-progress managed actions.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeEnvironmentManagedActionsResultSchema) },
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
      v.object({
        EnvironmentName: v.optional(v.string()),
        EnvironmentId: v.optional(v.string()),
        Status: v.optional(v.picklist(['Scheduled', 'Pending', 'Running', 'Unknown'])),
        Action: v.literal('DescribeEnvironmentManagedActions'),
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
    '/#Action=DescribeEnvironmentManagedActions',
    describeRoute({
      operationId: 'POST_DescribeEnvironmentManagedActions',
      description: "Lists an environment's upcoming and in-progress managed actions.",
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeEnvironmentManagedActionsResultSchema) },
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
      v.object({
        Action: v.literal('DescribeEnvironmentManagedActions'),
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
