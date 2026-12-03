import { Elysia } from 'elysia'
import {
  GatewayARNSchema,
  InternalServerErrorSchema,
  InvalidGatewayRequestExceptionSchema,
  StartGatewayInputSchema,
  StartGatewayOutputSchema,
} from '../../components/schemas'
import { XAmzTargetStoragegateway20130630StartgatewayModel } from './model'

export const xAmzTargetStoragegateway20130630Startgateway = new Elysia()
  .model({
    GatewayARN: GatewayARNSchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidGatewayRequestException: InvalidGatewayRequestExceptionSchema,
    StartGatewayInput: StartGatewayInputSchema,
    StartGatewayOutput: StartGatewayOutputSchema,
  })
  .post('/#X-Amz-Target=StorageGateway_20130630.StartGateway', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetStoragegateway20130630StartgatewayModel.StartGatewayHeaders,
    body: 'StartGatewayInput',
    response: {
      200: 'StartGatewayOutput',
      480: 'InvalidGatewayRequestException',
      481: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        "<p>Starts a gateway that you previously shut down (see <a>ShutdownGateway</a>). After the gateway starts, you can then make other API calls, your applications can read from or write to the gateway's storage volumes and you will be able to take snapshot backups.</p> <note> <p>When you make a request, you will get a 200 OK success response immediately. However, it might take some time for the gateway to be ready. You should call <a>DescribeGatewayInformation</a> and check the status before making any additional API calls. For more information, see <a>ActivateGateway</a>.</p> </note> <p>To specify which gateway to start, use the Amazon Resource Name (ARN) of the gateway in your request.</p>",
      operationId: 'StartGateway',
    },
  })
