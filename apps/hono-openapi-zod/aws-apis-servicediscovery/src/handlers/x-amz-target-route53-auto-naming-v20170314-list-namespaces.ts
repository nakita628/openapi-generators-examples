import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator(
    'query',
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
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
      'x-amz-target': z.literal('Route53AutoNaming_v20170314.ListNamespaces'),
    }),
  ),
  validator('json', ListNamespacesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
