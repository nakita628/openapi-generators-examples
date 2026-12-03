import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        LoadBalancerName: 'string',
        Action: "'DescribeLoadBalancerAttributes'",
        Version: "'2012-06-01'",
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
      type({ Action: "'DescribeLoadBalancerAttributes'", Version: "'2012-06-01'" }),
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
