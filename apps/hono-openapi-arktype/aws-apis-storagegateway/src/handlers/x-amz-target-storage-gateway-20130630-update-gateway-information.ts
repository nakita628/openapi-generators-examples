import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidGatewayRequestExceptionSchema,
  InternalServerErrorSchema,
  UpdateGatewayInformationOutputSchema,
  UpdateGatewayInformationInputSchema,
} from '../components'

export const xAmzTargetStorageGateway20130630UpdateGatewayInformationHandler = new Hono().post(
  '/#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation',
  describeRoute({
    operationId: 'UpdateGatewayInformation',
    description:
      "<p>Updates a gateway's metadata, which includes the gateway's name and time zone. To specify which gateway to update, use the Amazon Resource Name (ARN) of the gateway in your request.</p> <note> <p>For gateways activated after September 2, 2015, the gateway's ARN contains the gateway ID rather than the gateway name. However, changing the name of the gateway has no effect on the gateway's ARN.</p> </note>",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateGatewayInformationOutputSchema) } },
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
      'x-amz-target': "'StorageGateway_20130630.UpdateGatewayInformation'",
    }),
  ),
  validator('json', UpdateGatewayInformationInputSchema),
  (c) => { throw new Error('Not implemented') },
)
