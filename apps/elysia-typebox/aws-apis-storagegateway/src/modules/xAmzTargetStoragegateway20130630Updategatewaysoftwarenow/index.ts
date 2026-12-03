import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  UpdateGatewaySoftwareNowInputSchema,
  UpdateGatewaySoftwareNowOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdategatewaysoftwarenowModel } from './model'

export const xAmzTargetStoragegateway20130630Updategatewaysoftwarenow = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    UpdateGatewaySoftwareNowInput: UpdateGatewaySoftwareNowInputSchema,
    UpdateGatewaySoftwareNowOutput: UpdateGatewaySoftwareNowOutputSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630UpdategatewaysoftwarenowModel.UpdateGatewaySoftwareNowHeaders,
      body: 'UpdateGatewaySoftwareNowInput',
      response: {
        200: 'UpdateGatewaySoftwareNowOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          '<p>Updates the gateway virtual machine (VM) software. The request immediately triggers the software update.</p> <note> <p>When you make this request, you get a <code>200 OK</code> success response immediately. However, it might take some time for the update to complete. You can call <a>DescribeGatewayInformation</a> to verify the gateway is in the <code>STATE_RUNNING</code> state.</p> </note> <important> <p>A software update forces a system restart of your gateway. You can minimize the chance of any disruption to your applications by increasing your iSCSI Initiators\' timeouts. For more information about increasing iSCSI Initiator timeouts for Windows and Linux, see <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/ConfiguringiSCSIClientInitiatorWindowsClient.html#CustomizeWindowsiSCSISettings">Customizing your Windows iSCSI settings</a> and <a href="https://docs.aws.amazon.com/storagegateway/latest/userguide/ConfiguringiSCSIClientInitiatorRedHatClient.html#CustomizeLinuxiSCSISettings">Customizing your Linux iSCSI settings</a>, respectively.</p> </important>',
        operationId: 'UpdateGatewaySoftwareNow',
      },
    },
  )
