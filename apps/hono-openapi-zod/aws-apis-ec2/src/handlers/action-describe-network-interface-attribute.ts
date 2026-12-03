import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DescribeNetworkInterfaceAttributeResultSchema } from '../components'

export const actionDescribeNetworkInterfaceAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeNetworkInterfaceAttribute',
    describeRoute({
      operationId: 'GET_DescribeNetworkInterfaceAttribute',
      description:
        'Describes a network interface attribute. You can specify only one attribute at a time.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeNetworkInterfaceAttributeResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Attribute: z
          .enum(['description', 'groupSet', 'sourceDestCheck', 'attachment'])
          .exactOptional(),
        DryRun: z.stringbool().exactOptional(),
        NetworkInterfaceId: z.string(),
        Action: z.literal('DescribeNetworkInterfaceAttribute'),
        Version: z.literal('2016-11-15'),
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
    '/#Action=DescribeNetworkInterfaceAttribute',
    describeRoute({
      operationId: 'POST_DescribeNetworkInterfaceAttribute',
      description:
        'Describes a network interface attribute. You can specify only one attribute at a time.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'text/xml': { schema: resolver(DescribeNetworkInterfaceAttributeResultSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeNetworkInterfaceAttribute'),
        Version: z.literal('2016-11-15'),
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
