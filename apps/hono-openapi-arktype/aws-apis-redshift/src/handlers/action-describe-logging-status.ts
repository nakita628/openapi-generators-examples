import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ClusterNotFoundFaultSchema, LoggingStatusSchema } from '../components'

export const actionDescribeLoggingStatusHandler = new Hono()
  .get(
    '/#Action=DescribeLoggingStatus',
    describeRoute({
      operationId: 'GET_DescribeLoggingStatus',
      description:
        'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(LoggingStatusSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        ClusterIdentifier: type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DescribeLoggingStatus'",
        Version: "'2012-12-01'",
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
    '/#Action=DescribeLoggingStatus',
    describeRoute({
      operationId: 'POST_DescribeLoggingStatus',
      description:
        'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(LoggingStatusSchema) } },
        },
        '480': {
          description: 'ClusterNotFoundFault',
          content: { 'text/xml': { schema: resolver(ClusterNotFoundFaultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DescribeLoggingStatus'", Version: "'2012-12-01'" })),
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
