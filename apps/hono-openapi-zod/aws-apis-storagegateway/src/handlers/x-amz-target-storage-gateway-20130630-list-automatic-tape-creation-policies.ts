import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  ListAutomaticTapeCreationPoliciesOutputSchema,
  ListAutomaticTapeCreationPoliciesInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies',
    describeRoute({
      operationId: 'ListAutomaticTapeCreationPolicies',
      description:
        '<p>Lists the automatic tape creation policies for a gateway. If there are no automatic tape creation policies for the gateway, it returns an empty list.</p> <p>This operation is only supported for tape gateways.</p>',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(ListAutomaticTapeCreationPoliciesOutputSchema) },
          },
        },
        '480': {
          description: 'InvalidGatewayRequestException',
          content: {
            'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) },
          },
        },
        '481': {
          description: 'InternalServerError',
          content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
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
        'x-amz-target': z.literal('StorageGateway_20130630.ListAutomaticTapeCreationPolicies'),
      }),
    ),
    validator('json', ListAutomaticTapeCreationPoliciesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
