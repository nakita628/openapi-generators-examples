import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidArnSchema,
  ResourceNotFoundSchema,
  ListTagsForResourceOutputSchema,
  ListTagsForResourceInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description:
      '<p>List tags for a given resource.</p> <p>Tags may only contain Unicode letters, digits, white space, or these symbols: <code>_ . : / = + - @</code>.</p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForResourceOutputSchema) } },
      },
      '480': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(InvalidArnSchema) } },
      },
      '481': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
    },
  }),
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
      'x-amz-target': z.literal('AWSStepFunctions.ListTagsForResource'),
    }),
  ),
  validator('json', ListTagsForResourceInputSchema),
  (c) => { throw new Error('Not implemented') },
)
