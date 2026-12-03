import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  CreateFleetLocationsInputSchema,
  CreateFleetLocationsOutputSchema,
  FleetArnSchema,
  FleetIdOrArnSchema,
  FleetStatusSchema,
  InternalServiceExceptionSchema,
  InvalidFleetStatusExceptionSchema,
  InvalidRequestExceptionSchema,
  LimitExceededExceptionSchema,
  LocationConfigurationSchema,
  LocationConfigurationListSchema,
  LocationStateSchema,
  LocationStateListSchema,
  LocationStringModelSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
  UnsupportedRegionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftCreatefleetlocationsModel } from './model'

export const xAmzTargetGameliftCreatefleetlocations = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    CreateFleetLocationsInput: CreateFleetLocationsInputSchema,
    CreateFleetLocationsOutput: CreateFleetLocationsOutputSchema,
    FleetArn: FleetArnSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    FleetStatus: FleetStatusSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidFleetStatusException: InvalidFleetStatusExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    LocationConfiguration: LocationConfigurationSchema,
    LocationConfigurationList: LocationConfigurationListSchema,
    LocationState: LocationStateSchema,
    LocationStateList: LocationStateListSchema,
    LocationStringModel: LocationStringModelSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.CreateFleetLocations', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftCreatefleetlocationsModel.CreateFleetLocationsHeaders,
    body: 'CreateFleetLocationsInput',
    response: {
      200: 'CreateFleetLocationsOutput',
      480: 'InternalServiceException',
      481: 'InvalidRequestException',
      482: 'UnauthorizedException',
      483: 'NotFoundException',
      484: 'InvalidFleetStatusException',
      485: 'UnsupportedRegionException',
      486: 'ConflictException',
      487: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description:
        '<p>Adds remote locations to a fleet and begins populating the new locations with EC2 instances. The new instances conform to the fleet\'s instance type, auto-scaling, and other configuration settings. </p> <note> <p>This operation cannot be used with fleets that don\'t support remote locations. Fleets can have multiple locations only if they reside in Amazon Web Services Regions that support this feature and were created after the feature was released in March 2021.</p> </note> <p>To add fleet locations, specify the fleet to be updated and provide a list of one or more locations. </p> <p>If successful, this operation returns the list of added locations with their status set to <code>NEW</code>. Amazon GameLift initiates the process of starting an instance in each added location. You can track the status of each new location by monitoring location creation events using <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeFleetEvents.html">DescribeFleetEvents</a>.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up fleets</a> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Multi-location fleets</a> </p>',
      operationId: 'CreateFleetLocations',
    },
  })
