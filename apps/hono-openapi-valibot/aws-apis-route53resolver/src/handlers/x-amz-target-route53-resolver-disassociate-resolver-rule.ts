import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ResourceNotFoundExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidParameterExceptionSchema,
  DisassociateResolverRuleResponseSchema,
  DisassociateResolverRuleRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverDisassociateResolverRuleHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.DisassociateResolverRule',
  describeRoute({
    operationId: 'DisassociateResolverRule',
    description:
      '<p>Removes the association between a specified Resolver rule and a specified VPC.</p> <important> <p>If you disassociate a Resolver rule from a VPC, Resolver stops forwarding DNS queries for the domain name that you specified in the Resolver rule. </p> </important>',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(DisassociateResolverRuleResponseSchema) },
        },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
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
      'x-amz-target': v.literal('Route53Resolver.DisassociateResolverRule'),
    }),
  ),
  validator('json', DisassociateResolverRuleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
