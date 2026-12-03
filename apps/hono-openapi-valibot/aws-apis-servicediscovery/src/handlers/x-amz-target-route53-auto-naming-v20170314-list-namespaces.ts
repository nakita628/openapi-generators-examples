import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  ListNamespacesResponseSchema,
  ListNamespacesRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314ListNamespacesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.ListNamespaces',
  describeRoute({
    operationId: 'ListNamespaces',
    description:
      'Lists summary information about the namespaces that were created by the current Amazon Web Services account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListNamespacesResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
    },
  }),
  validator('query', v.partial(v.object({ MaxResults: v.string(), NextToken: v.string() }))),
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
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.ListNamespaces'),
    }),
  ),
  validator('json', ListNamespacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
