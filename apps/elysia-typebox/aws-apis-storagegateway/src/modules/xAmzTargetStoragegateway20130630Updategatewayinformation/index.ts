import { Elysia } from 'elysia'
import {
  CloudWatchLogGroupARNSchema,
  GatewayARNSchema,
  GatewayCapacitySchema,
  GatewayNameSchema,
  GatewayTimezoneSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  UpdateGatewayInformationInputSchema,
  UpdateGatewayInformationOutputSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630UpdategatewayinformationModel } from './model'

export const xAmzTargetStoragegateway20130630Updategatewayinformation = new Elysia()
  .model({
    CloudWatchLogGroupARN: CloudWatchLogGroupARNSchema,
    GatewayARN: GatewayARNSchema,
    GatewayCapacity: GatewayCapacitySchema,
    GatewayName: GatewayNameSchema,
    GatewayTimezone: GatewayTimezoneSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    UpdateGatewayInformationInput: UpdateGatewayInformationInputSchema,
    UpdateGatewayInformationOutput: UpdateGatewayInformationOutputSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetStoragegateway20130630UpdategatewayinformationModel.UpdateGatewayInformationHeaders,
      body: 'UpdateGatewayInformationInput',
      response: {
        200: 'UpdateGatewayInformationOutput',
        480: 'InvalidGatewayRequestException',
        481: 'InternalServerError',
      },
      detail: {
        tags: [],
        description:
          "<p>Updates a gateway's metadata, which includes the gateway's name and time zone. To specify which gateway to update, use the Amazon Resource Name (ARN) of the gateway in your request.</p> <note> <p>For gateways activated after September 2, 2015, the gateway's ARN contains the gateway ID rather than the gateway name. However, changing the name of the gateway has no effect on the gateway's ARN.</p> </note>",
        operationId: 'UpdateGatewayInformation',
      },
    },
  )
