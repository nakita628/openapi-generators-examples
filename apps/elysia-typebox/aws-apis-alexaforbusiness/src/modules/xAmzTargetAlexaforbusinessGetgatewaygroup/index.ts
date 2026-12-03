import { Elysia } from 'elysia'
import {
  ArnSchema,
  GatewayGroupSchema,
  GatewayGroupDescriptionSchema,
  GatewayGroupNameSchema,
  GetGatewayGroupRequestSchema,
  GetGatewayGroupResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetgatewaygroupModel } from './model'

export const xAmzTargetAlexaforbusinessGetgatewaygroup = new Elysia()
  .model({
    Arn: ArnSchema,
    GatewayGroup: GatewayGroupSchema,
    GatewayGroupDescription: GatewayGroupDescriptionSchema,
    GatewayGroupName: GatewayGroupNameSchema,
    GetGatewayGroupRequest: GetGatewayGroupRequestSchema,
    GetGatewayGroupResponse: GetGatewayGroupResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetGatewayGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetgatewaygroupModel.GetGatewayGroupHeaders,
    body: 'GetGatewayGroupRequest',
    response: { 200: 'GetGatewayGroupResponse', 480: 'NotFoundException' },
    detail: {
      tags: [],
      description: 'Retrieves the details of a gateway group.',
      operationId: 'GetGatewayGroup',
    },
  })
