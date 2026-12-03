import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputSchema,
  NamespaceNotFoundSchema,
  ServiceNotFoundSchema,
  DiscoverInstancesResponseSchema,
  DiscoverInstancesRequestSchema,
  RequestLimitExceededSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314DiscoverInstancesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.DiscoverInstances',
  describeRoute({
    operationId: 'DiscoverInstances',
    description:
      'Discovers registered instances for a specified namespace and service. You can use <code>DiscoverInstances</code> to discover instances for any type of namespace. For public and private DNS namespaces, you can also use DNS queries to discover instances.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DiscoverInstancesResponseSchema) } },
      },
      '480': {
        description: 'ServiceNotFound',
        content: { 'application/json': { schema: resolver(ServiceNotFoundSchema) } },
      },
      '481': {
        description: 'NamespaceNotFound',
        content: { 'application/json': { schema: resolver(NamespaceNotFoundSchema) } },
      },
      '482': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
      '483': {
        description: 'RequestLimitExceeded',
        content: { 'application/json': { schema: resolver(RequestLimitExceededSchema) } },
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
      'x-amz-target': v.literal('Route53AutoNaming_v20170314.DiscoverInstances'),
    }),
  ),
  validator('json', DiscoverInstancesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
