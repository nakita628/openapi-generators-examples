import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ReservedNodeNotFoundFaultSchema,
  UnsupportedOperationFaultSchema,
  DescribeReservedNodeExchangeStatusOutputMessageSchema,
  ReservedNodeExchangeNotFoundFaultSchema,
} from '../components'

export const actionDescribeReservedNodeExchangeStatusHandler = new Hono()
  .get(
    '/#Action=DescribeReservedNodeExchangeStatus',
    describeRoute({
      operationId: 'GET_DescribeReservedNodeExchangeStatus',
      description:
        'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeReservedNodeExchangeStatusOutputMessageSchema) },
          },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ReservedNodeExchangeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeExchangeNotFoundFaultSchema) } },
        },
        '482': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'ReservedNodeId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'ReservedNodeExchangeRequestId?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        'MaxRecords?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'Marker?': type('string').narrow(
          (data, ctx) =>
            [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
        ),
        Action: "'DescribeReservedNodeExchangeStatus'",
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
    '/#Action=DescribeReservedNodeExchangeStatus',
    describeRoute({
      operationId: 'POST_DescribeReservedNodeExchangeStatus',
      description:
        'Returns exchange status details and associated metadata for a reserved-node exchange. Statuses include such values as in progress and requested.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeReservedNodeExchangeStatusOutputMessageSchema) },
          },
        },
        '480': {
          description: 'ReservedNodeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeNotFoundFaultSchema) } },
        },
        '481': {
          description: 'ReservedNodeExchangeNotFoundFault',
          content: { 'text/xml': { schema: resolver(ReservedNodeExchangeNotFoundFaultSchema) } },
        },
        '482': {
          description: 'UnsupportedOperationFault',
          content: { 'text/xml': { schema: resolver(UnsupportedOperationFaultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'MaxRecords?': 'string',
        'Marker?': 'string',
        Action: "'DescribeReservedNodeExchangeStatus'",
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
