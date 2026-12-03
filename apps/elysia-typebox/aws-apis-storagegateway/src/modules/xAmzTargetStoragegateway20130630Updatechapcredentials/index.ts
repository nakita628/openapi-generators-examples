import { Elysia } from 'elysia'
import {
  ChapSecretSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  IqnNameSchema,
  TargetARNSchema,
  UpdateChapCredentialsInputSchema,
  UpdateChapCredentialsOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatechapcredentialsModel } from './model'

export const xAmzTargetStoragegateway20130630Updatechapcredentials = new Elysia()
  .model({
    ChapSecret: ChapSecretSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    IqnName: IqnNameSchema,
    TargetARN: TargetARNSchema,
    UpdateChapCredentialsInput: UpdateChapCredentialsInputSchema,
    UpdateChapCredentialsOutput: UpdateChapCredentialsOutputSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetStoragegateway20130630UpdatechapcredentialsModel.UpdateChapCredentialsHeaders,
    body: 'UpdateChapCredentialsInput',
    response: {
      200: 'UpdateChapCredentialsOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates the Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target. By default, a gateway does not have CHAP enabled; however, for added security, you might use it. This operation is supported in the volume and tape gateway types.</p> <important> <p>When you update CHAP credentials, all existing connections on the target are closed and initiators must reconnect with the new credentials.</p> </important>',
      operationId: 'UpdateChapCredentials',
    },
  })
