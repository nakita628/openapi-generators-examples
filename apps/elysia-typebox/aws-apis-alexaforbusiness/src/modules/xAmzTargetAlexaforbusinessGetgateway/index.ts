import { Elysia } from 'elysia'
import {
  ArnSchema,
  GatewaySchema,
  GatewayDescriptionSchema,
  GatewayNameSchema,
  GatewayVersionSchema,
  GetGatewayRequestSchema,
  GetGatewayResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetgatewayModel } from './model'

export const xAmzTargetAlexaforbusinessGetgateway = new Elysia()
  .model({
    Arn: ArnSchema,
    Gateway: GatewaySchema,
    GatewayDescription: GatewayDescriptionSchema,
    GatewayName: GatewayNameSchema,
    GatewayVersion: GatewayVersionSchema,
    GetGatewayRequest: GetGatewayRequestSchema,
    GetGatewayResponse: GetGatewayResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetGateway', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetgatewayModel.GetGatewayHeaders,
    body: 'GetGatewayRequest',
    response: { 200: 'GetGatewayResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Retrieves the details of a gateway.',
      operationId: 'GetGateway',
    },
  })
