import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { DescribeAccountLimitsOutputSchema } from '../components'

export const actionDescribeAccountLimitsHandler = new Hono()
  .get(
    '/#Action=DescribeAccountLimits',
    describeRoute({
      operationId: 'GET_DescribeAccountLimits',
      description:
        '<p>Describes the current Elastic Load Balancing resource limits for your AWS account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeAccountLimitsOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Marker: z.string().exactOptional(),
        PageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(400),
          )
          .exactOptional(),
        Action: z.literal('DescribeAccountLimits'),
        Version: z.literal('2012-06-01'),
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
    '/#Action=DescribeAccountLimits',
    describeRoute({
      operationId: 'POST_DescribeAccountLimits',
      description:
        '<p>Describes the current Elastic Load Balancing resource limits for your AWS account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeAccountLimitsOutputSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('DescribeAccountLimits'), Version: z.literal('2012-06-01') }),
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
