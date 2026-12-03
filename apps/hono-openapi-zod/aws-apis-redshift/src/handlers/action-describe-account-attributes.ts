import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StringSchema, AccountAttributeListSchema } from '../components'

export const actionDescribeAccountAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeAccountAttributes',
    describeRoute({
      operationId: 'GET_DescribeAccountAttributes',
      description: 'Returns a list of attributes attached to an account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AccountAttributeListSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        AttributeNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.intersection(StringSchema, z.any())),
          )
          .exactOptional(),
        Action: z.literal('DescribeAccountAttributes'),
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
    '/#Action=DescribeAccountAttributes',
    describeRoute({
      operationId: 'POST_DescribeAccountAttributes',
      description: 'Returns a list of attributes attached to an account',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(AccountAttributeListSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeAccountAttributes'),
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
