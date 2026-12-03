import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ThrottlingExceptionSchema,
  InsufficientCapacityExceptionSchema,
  LimitExceededExceptionSchema,
  CreateFirewallPolicyResponseSchema,
  CreateFirewallPolicyRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112CreateFirewallPolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy',
  describeRoute({
    operationId: 'CreateFirewallPolicy',
    description:
      '<p>Creates the firewall policy for the firewall according to the specifications. </p> <p>An Network Firewall firewall policy defines the behavior of a firewall, in a collection of stateless and stateful rule groups and other settings. You can use one firewall policy for multiple firewalls. </p>',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(CreateFirewallPolicyResponseSchema) } },
      },
      '480': {
        description: 'LimitExceededException',
        content: { 'application/json': { schema: resolver(LimitExceededExceptionSchema) } },
      },
      '481': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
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
        description: 'InsufficientCapacityException',
        content: { 'application/json': { schema: resolver(InsufficientCapacityExceptionSchema) } },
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
      'x-amz-target': v.literal('NetworkFirewall_20201112.CreateFirewallPolicy'),
    }),
  ),
  validator('json', CreateFirewallPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
