import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  ListOperationsResponseSchema,
  ListOperationsRequestSchema,
} from '../components'

export const xAmzTargetRoute53AutoNamingV20170314ListOperationsHandler = new Hono().post(
  '/#X-Amz-Target=Route53AutoNaming_v20170314.ListOperations',
  describeRoute({
    operationId: 'ListOperations',
    description: 'Lists operations that match the criteria that you specify.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListOperationsResponseSchema) } },
      },
      '480': {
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
      'x-amz-target': "'Route53AutoNaming_v20170314.ListOperations'",
    }),
  ),
  validator('json', ListOperationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
