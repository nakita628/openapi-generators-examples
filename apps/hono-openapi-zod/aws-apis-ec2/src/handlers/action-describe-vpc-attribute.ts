import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        Attribute: z.enum([
          'enableDnsSupport',
          'enableDnsHostnames',
          'enableNetworkAddressUsageMetrics',
        ]),
        VpcId: z.string(),
        DryRun: z.stringbool().exactOptional(),
        Action: z.literal('DescribeVpcAttribute'),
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
    validator(
      'query',
      z.object({ Action: z.literal('DescribeVpcAttribute'), Version: z.literal('2016-11-15') }),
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
