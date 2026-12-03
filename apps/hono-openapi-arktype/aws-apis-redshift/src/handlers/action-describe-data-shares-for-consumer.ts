import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidNamespaceFaultSchema,
  DescribeDataSharesForConsumerResultSchema,
} from '../components'

export const actionDescribeDataSharesForConsumerHandler = new Hono()
  .get(
    '/#Action=DescribeDataSharesForConsumer',
    describeRoute({
      operationId: 'GET_DescribeDataSharesForConsumer',
      description:
        'Returns a list of datashares where the account identifier being called is a consumer account identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeDataSharesForConsumerResultSchema) } },
        },
        '480': {
          description: 'InvalidNamespaceFault',
          content: { 'text/xml': { schema: resolver(InvalidNamespaceFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'ConsumerArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Status?': "'ACTIVE' | 'AVAILABLE'",
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DescribeDataSharesForConsumer'",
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
    '/#Action=DescribeDataSharesForConsumer',
    describeRoute({
      operationId: 'POST_DescribeDataSharesForConsumer',
      description:
        'Returns a list of datashares where the account identifier being called is a consumer account identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeDataSharesForConsumerResultSchema) } },
        },
        '480': {
          description: 'InvalidNamespaceFault',
          content: { 'text/xml': { schema: resolver(InvalidNamespaceFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeDataSharesForConsumer'",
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
