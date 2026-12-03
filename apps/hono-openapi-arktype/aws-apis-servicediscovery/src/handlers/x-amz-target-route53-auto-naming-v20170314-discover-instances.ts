import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53AutoNaming_v20170314.DiscoverInstances'",
    }),
  ),
  validator('json', DiscoverInstancesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
