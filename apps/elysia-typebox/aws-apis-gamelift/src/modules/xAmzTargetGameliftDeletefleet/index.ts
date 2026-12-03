import { Elysia, t } from 'elysia'
import {
  DeleteFleetInputSchema,
  FleetIdOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidFleetStatusExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  TaggingFailedExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletefleetModel } from './model'

export const xAmzTargetGameliftDeletefleet = new Elysia()
  .model({
    DeleteFleetInput: DeleteFleetInputSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidFleetStatusException: InvalidFleetStatusExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    TaggingFailedException: TaggingFailedExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteFleet', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeletefleetModel.DeleteFleetHeaders,
    body: 'DeleteFleetInput',
    response: {
      200: t.Void(),
      480: 'NotFoundException',
      481: 'InternalServiceException',
      482: 'InvalidFleetStatusException',
      483: 'UnauthorizedException',
      484: 'InvalidRequestException',
      485: 'TaggingFailedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes all resources and information related a fleet. Any current fleet instances, including those in remote locations, are shut down. You don\'t need to call <code>DeleteFleetLocations</code> separately.</p> <note> <p>If the fleet being deleted has a VPC peering connection, you first need to get a valid authorization (good for 24 hours) by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_CreateVpcPeeringAuthorization.html">CreateVpcPeeringAuthorization</a>. You do not need to explicitly delete the VPC peering connection.</p> </note> <p>To delete a fleet, specify the fleet ID to be terminated. During the deletion process the fleet status is changed to <code>DELETING</code>. When completed, the status switches to <code>TERMINATED</code> and the fleet event <code>FLEET_DELETED</code> is sent.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift Fleets</a> </p>',
      operationId: 'DeleteFleet',
    },
  })
