import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'Route53Resolver.GetResolverRulePolicy'",
    }),
  ),
  validator('json', GetResolverRulePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
