import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  DeleteChapCredentialsOutputSchema,
  DeleteChapCredentialsInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630DeleteChapCredentialsHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials',
  describeRoute({
    operationId: 'DeleteChapCredentials',
    description:
      'Deletes Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target and initiator pair. This operation is supported in volume and tape gateway types.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteChapCredentialsOutputSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.DeleteChapCredentials'",
    }),
  ),
  validator('json', DeleteChapCredentialsInputSchema),
  (c) => { throw new Error('Not implemented') },
)
