import { Elysia } from 'elysia'
import {
  ArnSchema,
  GatewayDescriptionSchema,
  GatewayNameSchema,
  GatewayVersionSchema,
  NameInUseExceptionSchema,
  NotFoundExceptionSchema,
  UpdateGatewayRequestSchema,
  UpdateGatewayResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUpdategatewayModel } from './model'

export const xAmzTargetAlexaforbusinessUpdategateway = new Elysia()
  .model({
    Arn: ArnSchema,
    GatewayDescription: GatewayDescriptionSchema,
    GatewayName: GatewayNameSchema,
    GatewayVersion: GatewayVersionSchema,
    NameInUseException: NameInUseExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UpdateGatewayRequest: UpdateGatewayRequestSchema,
    UpdateGatewayResponse: UpdateGatewayResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UpdateGateway', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessUpdategatewayModel.UpdateGatewayHeaders,
    body: 'UpdateGatewayRequest',
    response: { 200: 'UpdateGatewayResponse', 480: 'NotFoundException', 481: 'NameInUseException' },
    detail: {
      tags: [],
      description:
        'Updates the details of a gateway. If any optional field is not provided, the existing corresponding value is left unmodified.',
      operationId: 'UpdateGateway',
    },
  })
