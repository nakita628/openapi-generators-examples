import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  InvalidParameterExceptionSchema,
  UnknownResourceExceptionSchema,
  InvalidPolicyDocumentSchema,
  PutResolverRulePolicyResponseSchema,
  PutResolverRulePolicyRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverPutResolverRulePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.PutResolverRulePolicy',
  describeRoute({
    operationId: 'PutResolverRulePolicy',
    description:
      'Specifies an Amazon Web Services rule that you want to share with another account, the account that you want to share the rule with, and the operations that you want the account to be able to perform on the rule.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutResolverRulePolicyResponseSchema) } },
      },
      '480': {
        description: 'InvalidPolicyDocument',
        content: { 'application/json': { schema: resolver(InvalidPolicyDocumentSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '482': {
        description: 'UnknownResourceException',
        content: { 'application/json': { schema: resolver(UnknownResourceExceptionSchema) } },
      },
      '483': {
        description: 'InternalServiceErrorException',
        content: { 'application/json': { schema: resolver(InternalServiceErrorExceptionSchema) } },
      },
      '484': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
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
      'x-amz-target': z.literal('Route53Resolver.PutResolverRulePolicy'),
    }),
  ),
  validator('json', PutResolverRulePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
