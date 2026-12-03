import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  ListTagsForResourceResponseSchema,
  ListTagsForResourceRequestSchema,
  ResourceNotFoundExceptionSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314ListTagsForResourceHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.ListTagsForResource',
  describeRoute({
    operationId: 'ListTagsForResource',
    description: 'Lists tags for the specified resource.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListTagsForResourceResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
    },
  }),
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
      'x-amz-target': "'Route53AutoNaming_v20170314.ListTagsForResource'",
    }),
  ),
  validator('json', ListTagsForResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
