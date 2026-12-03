import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidTokenExceptionSchema,
  UpdateFirewallPolicyResponseSchema,
  UpdateFirewallPolicyRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112UpdateFirewallPolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy',
  describeRoute({
    operationId: 'UpdateFirewallPolicy',
    description: 'Updates the properties of the specified firewall policy.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateFirewallPolicyResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
      },
      '483': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '484': {
        description: 'InvalidTokenException',
        content: { 'application/json': { schema: resolver(InvalidTokenExceptionSchema) } },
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
      'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateFirewallPolicy'),
    }),
  ),
  validator('json', UpdateFirewallPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
