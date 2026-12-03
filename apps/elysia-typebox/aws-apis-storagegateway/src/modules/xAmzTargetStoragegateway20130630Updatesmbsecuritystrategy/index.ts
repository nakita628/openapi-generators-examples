import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  SMBSecurityStrategySchema,
  UpdateSMBSecurityStrategyInputSchema,
  UpdateSMBSecurityStrategyOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdatesmbsecuritystrategyModel } from './model'

export const xAmzTargetStoragegateway20130630Updatesmbsecuritystrategy = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    SMBSecurityStrategy: SMBSecurityStrategySchema,
    UpdateSMBSecurityStrategyInput: UpdateSMBSecurityStrategyInputSchema,
    UpdateSMBSecurityStrategyOutput: UpdateSMBSecurityStrategyOutputSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630UpdatesmbsecuritystrategyModel.UpdateSMBSecurityStrategyHeaders,
      body: 'UpdateSMBSecurityStrategyInput',
      response: {
        200: 'UpdateSMBSecurityStrategyOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the SMB security strategy on a file gateway. This action is only supported in file gateways.</p> <note> <p>This API is called Security level in the User Guide.</p> <p>A higher security level can affect performance of the gateway.</p> </note>',
        operationId: 'UpdateSMBSecurityStrategy',
      },
    },
  )
