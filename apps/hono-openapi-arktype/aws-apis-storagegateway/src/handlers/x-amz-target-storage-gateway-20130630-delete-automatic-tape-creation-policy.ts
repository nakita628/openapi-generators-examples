import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DeleteAutomaticTapeCreationPolicyOutputSchema,
  DeleteAutomaticTapeCreationPolicyInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyHandler =
  new Hono().post(
    '/#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy',
    describeRoute({
      operationId: 'DeleteAutomaticTapeCreationPolicy',
      description:
        'Deletes the automatic tape creation policy of a gateway. If you delete this policy, new virtual tapes must be created manually. Use the Amazon Resource Name (ARN) of the gateway in your request to remove the policy.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': { schema: resolver(DeleteAutomaticTapeCreationPolicyOutputSchema) },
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
        'x-amz-target': "'StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy'",
      }),
    ),
    validator('json', DeleteAutomaticTapeCreationPolicyInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
