import { Elysia } from 'elysia'
import {
  DisableGatewayInputSchema,
  DisableGatewayOutputSchema,
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630DisablegatewayModel } from './model'

export const xAmzTargetStoragegateway20130630Disablegateway = new Elysia()
  .model({
    DisableGatewayInput: DisableGatewayInputSchema,
    DisableGatewayOutput: DisableGatewayOutputSchema,
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.DisableGateway', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630DisablegatewayModel.DisableGatewayHeaders,
    body: 'DisableGatewayInput',
    response: {
      200: 'DisableGatewayOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        '<p>Disables a tape gateway when the gateway is no longer functioning. For example, if your gateway VM is damaged, you can disable the gateway so you can recover virtual tapes.</p> <p>Use this operation for a tape gateway that is not reachable or not functioning. This operation is only supported in the tape gateway type.</p> <important> <p>After a gateway is disabled, it cannot be enabled.</p> </important>',
      operationId: 'DisableGateway',
    },
  })
