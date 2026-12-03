import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessPointNameSchema,
  AccessPointNotFoundExceptionSchema,
  RemoveTagsOutputSchema,
  TagKeyOnlySchema,
} from '../components'

export const actionRemoveTagsHandler = new Hono()
  .get(
    '/#Action=RemoveTags',
    describeRoute({
      operationId: 'GET_RemoveTags',
      description: 'Removes one or more tags from the specified load balancer.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RemoveTagsOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        LoadBalancerNames: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(AccessPointNameSchema),
        ),
        Tags: z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(TagKeyOnlySchema).min(1),
        ),
        Action: z.literal('RemoveTags'),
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
    '/#Action=RemoveTags',
    describeRoute({
      operationId: 'POST_RemoveTags',
      description: 'Removes one or more tags from the specified load balancer.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'text/xml': { schema: resolver(RemoveTagsOutputSchema) } },
        },
        '480': {
          description: 'AccessPointNotFoundException',
          content: { 'text/xml': { schema: resolver(AccessPointNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'query',
      z.object({ Action: z.literal('RemoveTags'), Version: z.literal('2012-06-01') }),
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
