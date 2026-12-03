import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { CustomerStorageMessageSchema } from '../components'

export const actionDescribeStorageHandler = new Hono()
  .get(
    '/#Action=DescribeStorage',
    describeRoute({
      operationId: 'GET_DescribeStorage',
      description: 'Returns account level backups storage size and provisional storage.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CustomerStorageMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeStorage'), Version: z.literal('2012-12-01') }),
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
    '/#Action=DescribeStorage',
    describeRoute({
      operationId: 'POST_DescribeStorage',
      description: 'Returns account level backups storage size and provisional storage.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(CustomerStorageMessageSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeStorage'), Version: z.literal('2012-12-01') }),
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
