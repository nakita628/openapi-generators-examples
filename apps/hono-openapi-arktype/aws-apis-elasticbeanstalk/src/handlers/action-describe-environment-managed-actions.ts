import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'EnvironmentName?': 'string',
        'EnvironmentId?': 'string',
        'Status?': "'Scheduled' | 'Pending' | 'Running' | 'Unknown'",
        Action: "'DescribeEnvironmentManagedActions'",
        Version: "'2010-12-01'",
      }),
    ),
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
      }),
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
      type({ Action: "'DescribeEnvironmentManagedActions'", Version: "'2010-12-01'" }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
