import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  ListDomainsResponseSchema,
  ListDomainsRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515ListDomainsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ListDomains',
  describeRoute({
    operationId: 'ListDomains',
    description:
      'This operation returns all the domain names registered with Amazon Route 53 for the current Amazon Web Services account if no filtering conditions are used.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListDomainsResponseSchema) } },
      },
      '480': {
        description: 'InvalidInput',
        content: { 'application/json': { schema: resolver(InvalidInputSchema) } },
      },
    },
  }),
  validator('query', type({ 'MaxItems?': 'string', 'Marker?': 'string' })),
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
      'x-amz-target': "'Route53Domains_v20140515.ListDomains'",
    }),
  ),
  validator('json', ListDomainsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
