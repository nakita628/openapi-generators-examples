import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  TargetGroupNotFoundExceptionSchema,
  DescribeTargetGroupAttributesOutputSchema,
} from '../components'

export const actionDescribeTargetGroupAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeTargetGroupAttributes',
    describeRoute({
      operationId: 'GET_DescribeTargetGroupAttributes',
      description:
        '<p>Describes the attributes for the specified target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeTargetGroupAttributesOutputSchema) } },
        },
        '480': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        TargetGroupArn: v.string(),
        Action: v.literal('DescribeTargetGroupAttributes'),
        Version: v.literal('2015-12-01'),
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
    '/#Action=DescribeTargetGroupAttributes',
    describeRoute({
      operationId: 'POST_DescribeTargetGroupAttributes',
      description:
        '<p>Describes the attributes for the specified target group.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Application Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Network Load Balancers Guide</i> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/target-groups.html#target-group-attributes">Target group attributes</a> in the <i>Gateway Load Balancers Guide</i> </p> </li> </ul>',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeTargetGroupAttributesOutputSchema) } },
        },
        '480': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        Action: v.literal('DescribeTargetGroupAttributes'),
        Version: v.literal('2015-12-01'),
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
