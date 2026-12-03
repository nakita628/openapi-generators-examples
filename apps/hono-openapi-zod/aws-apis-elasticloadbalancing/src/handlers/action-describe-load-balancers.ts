import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessPointNameSchema,
  AccessPointNotFoundExceptionSchema,
  DescribeAccessPointsOutputSchema,
  DependencyThrottleExceptionSchema,
} from '../components'

export const actionDescribeLoadBalancersHandler = new Hono()
  .get(
    '/#Action=DescribeLoadBalancers',
    describeRoute({
      operationId: 'GET_DescribeLoadBalancers',
      description:
        'Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeAccessPointsOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'DependencyThrottleException',
          content: { 'text/xml': { schema: resolver(DependencyThrottleExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        LoadBalancerNames: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(AccessPointNameSchema),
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
        Action: z.literal('DescribeLoadBalancers'),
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
    '/#Action=DescribeLoadBalancers',
    describeRoute({
      operationId: 'POST_DescribeLoadBalancers',
      description:
        'Describes the specified the load balancers. If no load balancers are specified, the call describes all of your load balancers.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeAccessPointsOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'DependencyThrottleException',
          content: { 'text/xml': { schema: resolver(DependencyThrottleExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        Marker: z.string().exactOptional(),
        Action: z.literal('DescribeLoadBalancers'),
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
