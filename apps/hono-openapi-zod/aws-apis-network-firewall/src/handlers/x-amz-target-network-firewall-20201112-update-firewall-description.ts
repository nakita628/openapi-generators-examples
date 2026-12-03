import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidTokenExceptionSchema,
  UpdateFirewallDescriptionResponseSchema,
  UpdateFirewallDescriptionRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription',
  describeRoute({
    operationId: 'UpdateFirewallDescription',
    description:
      "Modifies the description for the specified firewall. Use the description to help you identify the firewall when you're working with it. ",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateFirewallDescriptionResponseSchema) },
        },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '482': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '483': {
        description: 'ThrottlingException',
        content: { 'application/json': { schema: resolver(ThrottlingExceptionSchema) } },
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
      'x-amz-target': z.literal('NetworkFirewall_20201112.UpdateFirewallDescription'),
    }),
  ),
  validator('json', UpdateFirewallDescriptionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
