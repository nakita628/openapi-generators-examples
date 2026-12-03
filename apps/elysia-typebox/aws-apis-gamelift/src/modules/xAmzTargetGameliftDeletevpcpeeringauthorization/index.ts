import { Elysia } from 'elysia'
import {
  DeleteVpcPeeringAuthorizationInputSchema,
  DeleteVpcPeeringAuthorizationOutputSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletevpcpeeringauthorizationModel } from './model'

export const xAmzTargetGameliftDeletevpcpeeringauthorization = new Elysia()
  .model({
    DeleteVpcPeeringAuthorizationInput: DeleteVpcPeeringAuthorizationInputSchema,
    DeleteVpcPeeringAuthorizationOutput: DeleteVpcPeeringAuthorizationOutputSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteVpcPeeringAuthorization', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetGameliftDeletevpcpeeringauthorizationModel.DeleteVpcPeeringAuthorizationHeaders,
    body: 'DeleteVpcPeeringAuthorizationInput',
    response: {
      200: 'DeleteVpcPeeringAuthorizationOutput',
      480: 'UnauthorizedException',
      481: 'InvalidRequestException',
      482: 'NotFoundException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p>Cancels a pending VPC peering authorization for the specified VPC. If you need to delete an existing VPC peering connection, use <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DeleteVpcPeeringConnection.html">DeleteVpcPeeringConnection</a>.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DeleteVpcPeeringAuthorization',
    },
  })
