import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DeleteTapePoolOutputSchema,
  DeleteTapePoolInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DeleteTapePoolHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteTapePool',
  describeRoute({
    operationId: 'DeleteTapePool',
    description:
      'Delete a custom tape pool. A custom tape pool can only be deleted if there are no tapes in the pool and if there are no automatic tape creation policies that reference the custom tape pool.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteTapePoolOutputSchema) } },
      },
      '480': {
        description: 'InvalidGatewayRequestException',
        content: { 'application/json': { schema: resolver(InvalidGatewayRequestExceptionSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.DeleteTapePool'",
    }),
  ),
  validator('json', DeleteTapePoolInputSchema),
  (c) => { throw new Error('Not implemented') },
)
