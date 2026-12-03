import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  GetFirewallDomainListResponseSchema,
  GetFirewallDomainListRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverGetFirewallDomainListHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetFirewallDomainList',
  describeRoute({
    operationId: 'GetFirewallDomainList',
    description: 'Retrieves the specified firewall domain list.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetFirewallDomainListResponseSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': z.literal('Route53Resolver.GetFirewallDomainList'),
    }),
  ),
  validator('json', GetFirewallDomainListRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
