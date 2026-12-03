import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  ListFirewallRuleGroupAssociationsResponseSchema,
  ListFirewallRuleGroupAssociationsRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations',
  describeRoute({
    operationId: 'ListFirewallRuleGroupAssociations',
    description:
      '<p>Retrieves the firewall rule group associations that you have defined. Each association enables DNS filtering for a VPC with one rule group. </p> <p>A single call might return only a partial list of the associations. For information, see <code>MaxResults</code>. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(ListFirewallRuleGroupAssociationsResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': v.literal('Route53Resolver.ListFirewallRuleGroupAssociations'),
    }),
  ),
  validator('json', ListFirewallRuleGroupAssociationsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
