import { Elysia } from 'elysia'
import {
  ArnSchema,
  DeleteGatewayGroupRequestSchema,
  DeleteGatewayGroupResponseSchema,
  ResourceAssociatedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeletegatewaygroupModel } from './model'

export const xAmzTargetAlexaforbusinessDeletegatewaygroup = new Elysia()
  .model({
    Arn: ArnSchema,
    DeleteGatewayGroupRequest: DeleteGatewayGroupRequestSchema,
    DeleteGatewayGroupResponse: DeleteGatewayGroupResponseSchema,
    ResourceAssociatedException: ResourceAssociatedExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteGatewayGroup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessDeletegatewaygroupModel.DeleteGatewayGroupHeaders,
    body: 'DeleteGatewayGroupRequest',
    response: { 200: 'DeleteGatewayGroupResponse', 480: 'ResourceAssociatedException' },
    detail: {
      tags: [],
      description: 'Deletes a gateway group.',
      operationId: 'DeleteGatewayGroup',
    },
  })
