import { Elysia } from 'elysia'
import {
  DescribeFleetLocationAttributesInputSchema,
  DescribeFleetLocationAttributesOutputSchema,
  FleetActionSchema,
  FleetActionListSchema,
  FleetArnSchema,
  FleetIdOrArnSchema,
  FleetStatusSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  LocationAttributesSchema,
  LocationAttributesListSchema,
  LocationListSchema,
  LocationStateSchema,
  LocationStringModelSchema,
  LocationUpdateStatusSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  PositiveIntegerSchema,
  UnauthorizedExceptionSchema,
  UnsupportedRegionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribefleetlocationattributesModel } from './model'

export const xAmzTargetGameliftDescribefleetlocationattributes = new Elysia()
  .model({
    DescribeFleetLocationAttributesInput: DescribeFleetLocationAttributesInputSchema,
    DescribeFleetLocationAttributesOutput: DescribeFleetLocationAttributesOutputSchema,
    FleetAction: FleetActionSchema,
    FleetActionList: FleetActionListSchema,
    FleetArn: FleetArnSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    FleetStatus: FleetStatusSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    LocationAttributes: LocationAttributesSchema,
    LocationAttributesList: LocationAttributesListSchema,
    LocationList: LocationListSchema,
    LocationState: LocationStateSchema,
    LocationStringModel: LocationStringModelSchema,
    LocationUpdateStatus: LocationUpdateStatusSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PositiveInteger: PositiveIntegerSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=GameLift.DescribeFleetLocationAttributes',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetGameliftDescribefleetlocationattributesModel.DescribeFleetLocationAttributesQuery,
      headers:
        XAmzTargetGameliftDescribefleetlocationattributesModel.DescribeFleetLocationAttributesHeaders,
      body: 'DescribeFleetLocationAttributesInput',
      response: {
        200: 'DescribeFleetLocationAttributesOutput',
        480: 'InternalServiceException',
        481: 'InvalidRequestException',
        482: 'UnauthorizedException',
        483: 'NotFoundException',
        484: 'UnsupportedRegionException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves information on a fleet\'s remote locations, including life-cycle status and any suspended fleet activity. </p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To get data for specific locations, provide a fleet identifier and a list of locations. Location data is returned in the order that it is requested. </p> </li> <li> <p>To get data for all locations, provide a fleet identifier only. Location data is returned in no particular order. </p> </li> </ul> <p>When requesting attributes for multiple locations, use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>LocationAttributes</code> object is returned for each requested location. If the fleet does not have a requested location, no information is returned. This operation does not return the home Region. To get information on a fleet\'s home Region, call <code>DescribeFleetAttributes</code>.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
        operationId: 'DescribeFleetLocationAttributes',
      },
    },
  )
