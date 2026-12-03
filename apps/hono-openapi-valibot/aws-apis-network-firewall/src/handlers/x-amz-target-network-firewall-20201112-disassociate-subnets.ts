import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidTokenExceptionSchema,
  InvalidOperationExceptionSchema,
  DisassociateSubnetsResponseSchema,
  DisassociateSubnetsRequestSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112DisassociateSubnetsHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets',
  describeRoute({
    operationId: 'DisassociateSubnets',
    description:
      'Removes the specified subnet associations from the firewall. This removes the firewall endpoints from the subnets and removes any network filtering protections that the endpoints were providing. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DisassociateSubnetsResponseSchema) } },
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
      '485': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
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
      'x-amz-target': v.literal('NetworkFirewall_20201112.DisassociateSubnets'),
    }),
  ),
  validator('json', DisassociateSubnetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
