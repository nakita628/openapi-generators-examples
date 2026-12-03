import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({ Action: v.literal('DescribeStorage'), Version: v.literal('2012-12-01') }),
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
      v.object({ Action: v.literal('DescribeStorage'), Version: v.literal('2012-12-01') }),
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
