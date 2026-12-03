import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.object({
        Attribute: v.optional(
          v.picklist(['description', 'groupSet', 'sourceDestCheck', 'attachment']),
        ),
        DryRun: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        NetworkInterfaceId: v.string(),
        Action: v.literal('DescribeNetworkInterfaceAttribute'),
        Version: v.literal('2016-11-15'),
      }),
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
      v.object({
        Action: v.literal('DescribeNetworkInterfaceAttribute'),
        Version: v.literal('2016-11-15'),
      }),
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
