import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ResourceNotFoundExceptionSchema,
  ValidationExceptionSchema,
  AccessDeniedExceptionSchema,
  InternalServiceErrorExceptionSchema,
  ThrottlingExceptionSchema,
  GetFirewallConfigResponseSchema,
  GetFirewallConfigRequestSchema,
} from '../components'

export const xAmzTargetRoute53ResolverGetFirewallConfigHandler = new Hono().post(
  '/#X-Amz-Target=Route53Resolver.GetFirewallConfig',
  describeRoute({
    operationId: 'GetFirewallConfig',
    description:
      'Retrieves the configuration of the firewall behavior provided by DNS Firewall for a single VPC from Amazon Virtual Private Cloud (Amazon VPC). ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetFirewallConfigResponseSchema) } },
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
      '484': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': z.literal('Route53Resolver.GetFirewallConfig'),
    }),
  ),
  validator('json', GetFirewallConfigRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
