import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  UnknownResourceExceptionSchema,
  GetResolverRulePolicyResponseSchema,
  GetResolverRulePolicyRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverGetResolverRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetResolverRulePolicy',
  describeRoute({
    operationId: 'GetResolverRulePolicy',
    description:
      'Gets information about the Resolver rule policy for a specified rule. A Resolver rule policy includes the rule that you want to share with another account, the account that you want to share the rule with, and the Resolver operations that you want to allow the account to use. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetResolverRulePolicyResponseSchema) } },
      },
      '480': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '481': {
        description: 'UnknownResourceException',
        content: { 'application/json': { schema: resolver(UnknownResourceExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '483': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': v.literal('Route53Resolver.GetResolverRulePolicy'),
    }),
  ),
  validator('json', GetResolverRulePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
