import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidNamespaceFaultSchema,
  DescribeDataSharesForProducerResultSchema,
} from '../components'

export const actionDescribeDataSharesForProducerHandler = new Hono()
  .get(
    '/#Action=DescribeDataSharesForProducer',
    describeRoute({
      operationId: 'GET_DescribeDataSharesForProducer',
      description:
        'Returns a list of datashares when the account identifier being called is a producer account identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeDataSharesForProducerResultSchema) } },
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
        'ProducerArn?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'Status?':
          "'ACTIVE' | 'AUTHORIZED' | 'PENDING_AUTHORIZATION' | 'DEAUTHORIZED' | 'REJECTED'",
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DescribeDataSharesForProducer'",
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
    '/#Action=DescribeDataSharesForProducer',
    describeRoute({
      operationId: 'POST_DescribeDataSharesForProducer',
      description:
        'Returns a list of datashares when the account identifier being called is a producer account identifier.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeDataSharesForProducerResultSchema) } },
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
        Action: "'DescribeDataSharesForProducer'",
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
