import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  ConflictExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  DisassociateFirewallRuleGroupResponseSchema,
  DisassociateFirewallRuleGroupRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverDisassociateFirewallRuleGroupHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup',
  describeRoute({
    operationId: 'DisassociateFirewallRuleGroup',
    description:
      'Disassociates a <a>FirewallRuleGroup</a> from a VPC, to remove DNS filtering from the VPC. ',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateFirewallRuleGroupResponseSchema) },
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
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '483': {
        description: 'ConflictException',
        content: { 'application/json': { schema: resolver(ConflictExceptionSchema) } },
      },
      '484': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '485': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('Route53Resolver.DisassociateFirewallRuleGroup'),
    }),
  ),
  validator('json', DisassociateFirewallRuleGroupRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
