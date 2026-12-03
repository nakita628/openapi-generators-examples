import { Elysia } from 'elysia'
import {
  DeleteFleetLocationsInputSchema,
  DeleteFleetLocationsOutputSchema,
  FleetArnSchema,
  FleetIdOrArnSchema,
  FleetStatusSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationListSchema,
  LocationStateSchema,
  LocationStateListSchema,
  LocationStringModelSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
  UnsupportedRegionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeletefleetlocationsModel } from './model'

export const xAmzTargetGameliftDeletefleetlocations = new Elysia()
  .model({
    DeleteFleetLocationsInput: DeleteFleetLocationsInputSchema,
    DeleteFleetLocationsOutput: DeleteFleetLocationsOutputSchema,
    FleetArn: FleetArnSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    FleetStatus: FleetStatusSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationList: LocationListSchema,
    LocationState: LocationStateSchema,
    LocationStateList: LocationStateListSchema,
    LocationStringModel: LocationStringModelSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeleteFleetLocations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeletefleetlocationsModel.DeleteFleetLocationsHeaders,
    body: 'DeleteFleetLocationsInput',
    response: {
      200: 'DeleteFleetLocationsOutput',
      480: 'InternalServiceException',
      481: 'InvalidRequestException',
      482: 'UnauthorizedException',
      483: 'NotFoundException',
      484: 'UnsupportedRegionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Removes locations from a multi-location fleet. When deleting a location, all game server process and all instances that are still active in the location are shut down. </p> <p>To delete fleet locations, identify the fleet ID and provide a list of the locations to be deleted. </p> <p>If successful, GameLift sets the location status to <code>DELETING</code>, and begins to shut down existing server processes and terminate instances in each location being deleted. When completed, the location status changes to <code>TERMINATED</code>.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
      operationId: 'DeleteFleetLocations',
    },
  })
