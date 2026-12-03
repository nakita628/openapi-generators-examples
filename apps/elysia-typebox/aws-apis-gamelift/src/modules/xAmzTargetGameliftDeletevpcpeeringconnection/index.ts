import { Elysia } from 'elysia'
import {
  DeleteVpcPeeringConnectionInputSchema,
  DeleteVpcPeeringConnectionOutputSchema,
  FleetIdSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletevpcpeeringconnectionModel } from './model'

export const xAmzTargetGameliftDeletevpcpeeringconnection = new Elysia()
  .model({
    DeleteVpcPeeringConnectionInput: DeleteVpcPeeringConnectionInputSchema,
    DeleteVpcPeeringConnectionOutput: DeleteVpcPeeringConnectionOutputSchema,
    FleetId: FleetIdSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteVpcPeeringConnection', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeletevpcpeeringconnectionModel.DeleteVpcPeeringConnectionHeaders,
    body: 'DeleteVpcPeeringConnectionInput',
    response: {
      200: 'DeleteVpcPeeringConnectionOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes a VPC peering connection. To delete the connection, you must have a valid authorization for the VPC peering connection that you want to delete.. </p> <p>Once a valid authorization exists, call this operation from the Amazon Web Services account that is used to manage the Amazon GameLift fleets. Identify the connection to delete by the connection ID and fleet ID. If successful, the connection is removed. </p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DeleteVpcPeeringConnection',
    },
  })
