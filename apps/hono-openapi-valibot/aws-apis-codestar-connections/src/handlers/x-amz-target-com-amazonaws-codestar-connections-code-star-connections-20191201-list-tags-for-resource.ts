import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  ListTagsForResourceOutputSchema,
  ListTagsForResourceInputSchema,
} from '../components'

export const xAmzTargetComAmazonawsCodestarConnectionsCodeStarConnections20191201ListTagsForResourceHandler =
  new Hono().post(
    '/#X-Amz-Target=com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
    describeRoute({
      operationId: 'ListTagsForResource',
      description:
        'Gets the set of key-value pairs (metadata) that are used to manage the resource.',
      responses: {
        '200': {
          description: 'Success',
          content: { 'application/json': { schema: resolver(ListTagsForResourceOutputSchema) } },
        },
        '480': {
          description: 'ResourceNotFoundException',
          content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'x-amz-content-sha256': v.optional(v.string()),
        'x-amz-date': v.optional(v.string()),
        'x-amz-algorithm': v.optional(v.string()),
        'x-amz-credential': v.optional(v.string()),
        'x-amz-security-token': v.optional(v.string()),
        'x-amz-signature': v.optional(v.string()),
        'x-amz-signedheaders': v.optional(v.string()),
        'x-amz-target': v.literal(
          'com.amazonaws.codestar.connections.CodeStar_connections_20191201.ListTagsForResource',
        ),
      }),
    ),
    validator('json', ListTagsForResourceInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
