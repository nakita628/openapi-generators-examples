import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'Attribute?': "'description' | 'groupSet' | 'sourceDestCheck' | 'attachment'",
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        NetworkInterfaceId: 'string',
        Action: "'DescribeNetworkInterfaceAttribute'",
        Version: "'2016-11-15'",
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
      type({ Action: "'DescribeNetworkInterfaceAttribute'", Version: "'2016-11-15'" }),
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
