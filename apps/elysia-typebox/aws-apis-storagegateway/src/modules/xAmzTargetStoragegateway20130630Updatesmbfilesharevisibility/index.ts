import { Elysia } from 'elysia'
import {
  Boolean2Schema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  UpdateSMBFileShareVisibilityInputSchema,
  UpdateSMBFileShareVisibilityOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatesmbfilesharevisibilityModel } from './model'

export const xAmzTargetStoragegateway20130630Updatesmbfilesharevisibility = new Elysia()
  .model({
    Boolean2: Boolean2Schema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    UpdateSMBFileShareVisibilityInput: UpdateSMBFileShareVisibilityInputSchema,
    UpdateSMBFileShareVisibilityOutput: UpdateSMBFileShareVisibilityOutputSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630UpdatesmbfilesharevisibilityModel.UpdateSMBFileShareVisibilityHeaders,
      body: 'UpdateSMBFileShareVisibilityInput',
      response: {
        200: 'UpdateSMBFileShareVisibilityOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          'Controls whether the shares on an S3 File Gateway are visible in a net view or browse list. The operation is only supported for S3 File Gateways.',
        operationId: 'UpdateSMBFileShareVisibility',
      },
    },
  )
