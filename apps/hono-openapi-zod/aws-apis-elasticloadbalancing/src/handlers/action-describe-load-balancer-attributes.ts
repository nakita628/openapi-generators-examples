import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessPointNotFoundExceptionSchema,
  DescribeLoadBalancerAttributesOutputSchema,
  LoadBalancerAttributeNotFoundExceptionSchema,
} from '../components'

export const actionDescribeLoadBalancerAttributesHandler = new Hono()
  .get(
    '/#Action=DescribeLoadBalancerAttributes',
    describeRoute({
      operationId: 'GET_DescribeLoadBalancerAttributes',
      description: 'Describes the attributes for the specified load balancer.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeLoadBalancerAttributesOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'LoadBalancerAttributeNotFoundException',
          content: {
            'text/xml': { schema: resolver(LoadBalancerAttributeNotFoundExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        LoadBalancerName: z.string(),
        Action: z.literal('DescribeLoadBalancerAttributes'),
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
    '/#Action=DescribeLoadBalancerAttributes',
    describeRoute({
      operationId: 'POST_DescribeLoadBalancerAttributes',
      description: 'Describes the attributes for the specified load balancer.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeLoadBalancerAttributesOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'LoadBalancerAttributeNotFoundException',
          content: {
            'text/xml': { schema: resolver(LoadBalancerAttributeNotFoundExceptionSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Action: z.literal('DescribeLoadBalancerAttributes'),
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
