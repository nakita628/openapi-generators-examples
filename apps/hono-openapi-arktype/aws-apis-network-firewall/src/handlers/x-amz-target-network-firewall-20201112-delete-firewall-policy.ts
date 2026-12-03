import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidOperationExceptionSchema,
  UnsupportedOperationExceptionSchema,
  DeleteFirewallPolicyResponseSchema,
  DeleteFirewallPolicyRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112DeleteFirewallPolicyHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy',
  describeRoute({
    operationId: 'DeleteFirewallPolicy',
    description: 'Deletes the specified <a>FirewallPolicy</a>. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteFirewallPolicyResponseSchema) } },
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
        description: 'UnsupportedOperationException',
        content: { 'application/json': { schema: resolver(UnsupportedOperationExceptionSchema) } },
      },
      '485': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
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
      'x-amz-target': "'NetworkFirewall_20201112.DeleteFirewallPolicy'",
    }),
  ),
  validator('json', DeleteFirewallPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
