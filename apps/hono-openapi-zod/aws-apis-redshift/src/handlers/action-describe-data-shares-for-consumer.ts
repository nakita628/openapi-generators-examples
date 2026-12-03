import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        ConsumerArn: z.string().max(2147483647).exactOptional(),
        Status: z.enum(['ACTIVE', 'AVAILABLE']).exactOptional(),
        MaxRecords: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        Marker: z.string().max(2147483647).exactOptional(),
        Action: z.literal('DescribeDataSharesForConsumer'),
        Version: z.literal('2012-12-01'),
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
      z.object({
        MaxRecords: z.string().exactOptional(),
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeDataSharesForConsumer'),
        Version: z.literal('2012-12-01'),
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
