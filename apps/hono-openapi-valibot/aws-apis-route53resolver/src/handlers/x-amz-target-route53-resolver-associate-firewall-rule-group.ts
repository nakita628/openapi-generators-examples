import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AssociateFirewallRuleGroupResponseSchema,
  AssociateFirewallRuleGroupRequestSchema,
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  LimitExceededExceptionSchema,
  ConflictExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
} from '../components'

export const xAmzTargetRoute53ResolverAssociateFirewallRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup',
  describeRoute({
    operationId: 'AssociateFirewallRuleGroup',
    description:
      'Associates a <a>FirewallRuleGroup</a> with a VPC, to provide DNS filtering for the VPC. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(AssociateFirewallRuleGroupResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '482': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '485': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '486': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': v.literal('Route53Resolver.AssociateFirewallRuleGroup'),
    }),
  ),
  validator('json', AssociateFirewallRuleGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
