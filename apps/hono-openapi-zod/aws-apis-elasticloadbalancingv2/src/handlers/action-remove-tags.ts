import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ListenerNotFoundExceptionSchema,
  ResourceArnSchema,
  TooManyTagsExceptionSchema,
  LoadBalancerNotFoundExceptionSchema,
  TargetGroupNotFoundExceptionSchema,
  RuleNotFoundExceptionSchema,
  RemoveTagsOutputSchema,
  TagKeySchema,
} from '../components'

export const actionRemoveTagsHandler = new Hono()
  .get(
    '/#Action=RemoveTags',
    describeRoute({
      operationId: 'GET_RemoveTags',
      description:
        'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RemoveTagsOutputSchema) } },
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
        '484': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        ResourceArns: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(ResourceArnSchema),
        ),
        TagKeys: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeySchema),
        ),
        Action: z.literal('RemoveTags'),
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
    '/#Action=RemoveTags',
    describeRoute({
      operationId: 'POST_RemoveTags',
      description:
        'Removes the specified tags from the specified Elastic Load Balancing resources. You can remove the tags for one or more Application Load Balancers, Network Load Balancers, Gateway Load Balancers, target groups, listeners, or rules.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RemoveTagsOutputSchema) } },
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
        '484': {
          description: 'TooManyTagsException',
          content: { 'text/xml': { schema: resolver(TooManyTagsExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('RemoveTags'), Version: z.literal('2015-12-01') }),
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
