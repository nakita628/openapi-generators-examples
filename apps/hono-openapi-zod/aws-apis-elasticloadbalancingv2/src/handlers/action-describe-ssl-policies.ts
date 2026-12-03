import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  SSLPolicyNotFoundExceptionSchema,
  DescribeSSLPoliciesOutputSchema,
  SslPolicyNameSchema,
} from '../components'

export const actionDescribeSslPoliciesHandler = new Hono()
  .get(
    '/#Action=DescribeSSLPolicies',
    describeRoute({
      operationId: 'GET_DescribeSSLPolicies',
      description:
        '<p>Describes the specified policies or all policies used for SSL negotiation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeSSLPoliciesOutputSchema) } },
        },
        '480': {
          description: 'SSLPolicyNotFoundException',
          content: { 'text/xml': { schema: resolver(SSLPolicyNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Names: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(SslPolicyNameSchema),
          )
          .exactOptional(),
        Marker: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(400),
          )
          .exactOptional(),
        LoadBalancerType: z.enum(['application', 'network', 'gateway']).exactOptional(),
        Action: z.literal('DescribeSSLPolicies'),
        Version: z.literal('2015-12-01'),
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
    '/#Action=DescribeSSLPolicies',
    describeRoute({
      operationId: 'POST_DescribeSSLPolicies',
      description:
        '<p>Describes the specified policies or all policies used for SSL negotiation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeSSLPoliciesOutputSchema) } },
        },
        '480': {
          description: 'SSLPolicyNotFoundException',
          content: { 'text/xml': { schema: resolver(SSLPolicyNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeSSLPolicies'), Version: z.literal('2015-12-01') }),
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
