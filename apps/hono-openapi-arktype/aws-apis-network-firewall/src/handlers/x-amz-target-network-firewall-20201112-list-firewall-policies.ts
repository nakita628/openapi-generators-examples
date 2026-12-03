import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  ListFirewallPoliciesResponseSchema,
  ListFirewallPoliciesRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112ListFirewallPoliciesHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies',
  describeRoute({
    operationId: 'ListFirewallPolicies',
    description:
      'Retrieves the metadata for the firewall policies that you have defined. Depending on your setting for max results and the number of firewall policies, a single call might not return the full list. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(ListFirewallPoliciesResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
      'x-amz-target': "'NetworkFirewall_20201112.ListFirewallPolicies'",
    }),
  ),
  validator('json', ListFirewallPoliciesRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
