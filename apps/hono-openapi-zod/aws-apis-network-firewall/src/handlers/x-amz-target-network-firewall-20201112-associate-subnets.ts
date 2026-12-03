import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidRequestExceptionSchema,
  InternalServerErrorSchema,
  ResourceNotFoundExceptionSchema,
  ThrottlingExceptionSchema,
  InvalidTokenExceptionSchema,
  InvalidOperationExceptionSchema,
  AssociateSubnetsResponseSchema,
  AssociateSubnetsRequestSchema,
  InsufficientCapacityExceptionSchema,
} from '../components'

export const xAmzTargetNetworkFirewall20201112AssociateSubnetsHandler = new Hono().post(
  '/#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets',
  describeRoute({
    operationId: 'AssociateSubnets',
    description:
      "<p>Associates the specified subnets in the Amazon VPC to the firewall. You can specify one subnet for each of the Availability Zones that the VPC spans. </p> <p>This request creates an Network Firewall firewall endpoint in each of the subnets. To enable the firewall's protections, you must also modify the VPC's route tables for each subnet's Availability Zone, to redirect the traffic that's coming into and going out of the zone through the firewall endpoint. </p>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(AssociateSubnetsResponseSchema) } },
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
      '486': {
        description: 'InsufficientCapacityException',
        content: { 'application/json': { schema: resolver(InsufficientCapacityExceptionSchema) } },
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
      'x-amz-target': z.literal('NetworkFirewall_20201112.AssociateSubnets'),
    }),
  ),
  validator('json', AssociateSubnetsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
