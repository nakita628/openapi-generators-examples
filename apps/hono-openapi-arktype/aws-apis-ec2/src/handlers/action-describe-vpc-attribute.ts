import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DescribeVpcAttributeResultSchema } from '../components'

export const actionDescribeVpcAttributeHandler = new Hono()
  .get(
    '/#Action=DescribeVpcAttribute',
    describeRoute({
      operationId: 'GET_DescribeVpcAttribute',
      description:
        'Describes the specified attribute of the specified VPC. You can specify only one attribute at a time.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeVpcAttributeResultSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        Attribute: "'enableDnsSupport' | 'enableDnsHostnames' | 'enableNetworkAddressUsageMetrics'",
        VpcId: 'string',
        'DryRun?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        Action: "'DescribeVpcAttribute'",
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
    '/#Action=DescribeVpcAttribute',
    describeRoute({
      operationId: 'POST_DescribeVpcAttribute',
      description:
        'Describes the specified attribute of the specified VPC. You can specify only one attribute at a time.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeVpcAttributeResultSchema) } },
        },
      },
    }),
    validator('query', type({ Action: "'DescribeVpcAttribute'", Version: "'2016-11-15'" })),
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
