import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ListenerNotFoundExceptionSchema,
  ResourceArnSchema,
  LoadBalancerNotFoundExceptionSchema,
  TargetGroupNotFoundExceptionSchema,
  RuleNotFoundExceptionSchema,
  DescribeTagsOutputSchema,
} from '../components'

export const actionDescribeTagsHandler = new Hono()
  .get(
    '/#Action=DescribeTags',
    describeRoute({
      operationId: 'GET_DescribeTags',
      description:
        'Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeTagsOutputSchema) } },
        },
        '480': {
          description: 'LoadBalancerNotFoundException',
          content: { 'text/xml': { schema: resolver(LoadBalancerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'RuleNotFoundException',
          content: { 'text/xml': { schema: resolver(RuleNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        ResourceArns: v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(ResourceArnSchema),
        ),
        Action: v.literal('DescribeTags'),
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
    '/#Action=DescribeTags',
    describeRoute({
      operationId: 'POST_DescribeTags',
      description:
        'Describes the tags for the specified Elastic Load Balancing resources. You can describe the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(DescribeTagsOutputSchema) } },
        },
        '480': {
          description: 'LoadBalancerNotFoundException',
          content: { 'text/xml': { schema: resolver(LoadBalancerNotFoundExceptionSchema) } },
        },
        '481': {
          description: 'TargetGroupNotFoundException',
          content: { 'text/xml': { schema: resolver(TargetGroupNotFoundExceptionSchema) } },
        },
        '482': {
          description: 'ListenerNotFoundException',
          content: { 'text/xml': { schema: resolver(ListenerNotFoundExceptionSchema) } },
        },
        '483': {
          description: 'RuleNotFoundException',
          content: { 'text/xml': { schema: resolver(RuleNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({ Action: v.literal('DescribeTags'), Version: v.literal('2015-12-01') }),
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
