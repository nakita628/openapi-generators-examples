import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'x-amz-content-sha256?': 'string',
        'x-amz-date?': 'string',
        'x-amz-algorithm?': 'string',
        'x-amz-credential?': 'string',
        'x-amz-security-token?': 'string',
        'x-amz-signature?': 'string',
        'x-amz-signedheaders?': 'string',
        'x-amz-target': "'StorageGateway_20130630.ListAutomaticTapeCreationPolicies'",
      }),
    ),
    validator('json', ListAutomaticTapeCreationPoliciesInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
