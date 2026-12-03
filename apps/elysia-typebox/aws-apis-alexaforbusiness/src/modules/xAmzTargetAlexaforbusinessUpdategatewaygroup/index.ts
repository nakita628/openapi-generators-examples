import { Elysia } from 'elysia'
import {
  ArnSchema,
  GatewayGroupDescriptionSchema,
  GatewayGroupNameSchema,
  NameInUseExceptionSchema,
  NotFoundExceptionSchema,
  UpdateGatewayGroupRequestSchema,
  UpdateGatewayGroupResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUpdategatewaygroupModel } from './model'

export const xAmzTargetAlexaforbusinessUpdategatewaygroup = new Elysia()
  .model({
    Arn: ArnSchema,
    GatewayGroupDescription: GatewayGroupDescriptionSchema,
    GatewayGroupName: GatewayGroupNameSchema,
    NameInUseException: NameInUseExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UpdateGatewayGroupRequest: UpdateGatewayGroupRequestSchema,
    UpdateGatewayGroupResponse: UpdateGatewayGroupResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UpdateGatewayGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessUpdategatewaygroupModel.UpdateGatewayGroupHeaders,
    body: 'UpdateGatewayGroupRequest',
    response: {
      200: 'UpdateGatewayGroupResponse',
      480: 'NotFoundException',
      481: 'NameInUseException',
    },
    detail: {
      tags: [],
      description:
        'Updates the details of a gateway group. If any optional field is not provided, the existing corresponding value is left unmodified.',
      operationId: 'UpdateGatewayGroup',
    },
  })
