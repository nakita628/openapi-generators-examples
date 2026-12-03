import { Elysia } from 'elysia'
import {
  DeleteChapCredentialsInputSchema,
  DeleteChapCredentialsOutputSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  IqnNameSchema,
  TargetARNSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DeletechapcredentialsModel } from './model'

export const xAmzTargetStoragegateway20130630Deletechapcredentials = new Elysia()
  .model({
    DeleteChapCredentialsInput: DeleteChapCredentialsInputSchema,
    DeleteChapCredentialsOutput: DeleteChapCredentialsOutputSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    IqnName: IqnNameSchema,
    TargetARN: TargetARNSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStoragegateway20130630DeletechapcredentialsModel.DeleteChapCredentialsHeaders,
    body: 'DeleteChapCredentialsInput',
    response: {
      200: 'DeleteChapCredentialsOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Deletes Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target and initiator pair. This operation is supported in volume and tape gateway types.',
      operationId: 'DeleteChapCredentials',
    },
  })
