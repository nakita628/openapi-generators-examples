import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputSchema,
  ViewBillingResponseSchema,
  ViewBillingRequestSchema,
} from '../components'

export const xAmzTargetRoute53DomainsV20140515ViewBillingHandler = new Hono().post(
  '/#X-Amz-Target=Route53Domains_v20140515.ViewBilling',
  describeRoute({
    operationId: 'ViewBilling',
    description:
      'Returns all the domain-related billing records for the current Amazon Web Services account for a specified period',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ViewBillingResponseSchema) } },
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
      'x-amz-target': "'Route53Domains_v20140515.ViewBilling'",
    }),
  ),
  validator('json', ViewBillingRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
