import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  ServiceNotFoundSchema,
  ListInstancesResponseSchema,
  ListInstancesRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314ListInstancesHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.ListInstances',
  describeRoute({
    operationId: 'ListInstances',
    description:
      'Lists summary information about the instances that you registered by using a specified service.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListInstancesResponseSchema) } },
      },
      '480': {
        description: 'ServiceNotFound',
        content: { 'application/json': { schema: resolver(ServiceNotFoundSchema) } },
      },
      '481': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxResults?': 'string', 'NextToken?': 'string' })),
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
      'x-amz-target': "'Route53AutoNaming_v20170314.ListInstances'",
    }),
  ),
  validator('json', ListInstancesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
