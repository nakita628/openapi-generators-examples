import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  PutFirewallRuleGroupPolicyResponseSchema,
  PutFirewallRuleGroupPolicyRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy',
  describeRoute({
    operationId: 'PutFirewallRuleGroupPolicy',
    description:
      'Attaches an Identity and Access Management (Amazon Web Services IAM) policy for sharing the rule group. You can use the policy to share the rule group using Resource Access Manager (RAM). ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(PutFirewallRuleGroupPolicyResponseSchema) },
        },
      },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '484': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': "'Route53Resolver.PutFirewallRuleGroupPolicy'",
    }),
  ),
  validator('json', PutFirewallRuleGroupPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
