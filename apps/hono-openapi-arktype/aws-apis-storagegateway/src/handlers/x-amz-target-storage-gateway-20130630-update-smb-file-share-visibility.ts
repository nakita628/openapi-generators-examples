import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  UpdateSMBFileShareVisibilityOutputSchema,
  UpdateSMBFileShareVisibilityInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630UpdateSmbFileShareVisibilityHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility',
  describeRoute({
    operationId: 'UpdateSMBFileShareVisibility',
    description:
      'Controls whether the shares on an S3 File Gateway are visible in a net view or browse list. The operation is only supported for S3 File Gateways.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(UpdateSMBFileShareVisibilityOutputSchema) },
        },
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
      'x-amz-target': "'StorageGateway_20130630.UpdateSMBFileShareVisibility'",
    }),
  ),
  validator('json', UpdateSMBFileShareVisibilityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
