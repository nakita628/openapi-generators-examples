import { Elysia } from 'elysia'
import {
  DescribeFleetPortSettingsInputSchema,
  DescribeFleetPortSettingsOutputSchema,
  FleetArnSchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  IpPermissionSchema,
  IpPermissionsListSchema,
  IpProtocolSchema,
  LocationStringModelSchema,
  LocationUpdateStatusSchema,
  NonBlankStringSchema,
  NotFoundExceptionSchema,
  PortNumberSchema,
  UnauthorizedExceptionSchema,
  UnsupportedRegionExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribefleetportsettingsModel } from './model'

export const xAmzTargetGameliftDescribefleetportsettings = new Elysia()
  .model({
    DescribeFleetPortSettingsInput: DescribeFleetPortSettingsInputSchema,
    DescribeFleetPortSettingsOutput: DescribeFleetPortSettingsOutputSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IpPermission: IpPermissionSchema,
    IpPermissionsList: IpPermissionsListSchema,
    IpProtocol: IpProtocolSchema,
    LocationStringModel: LocationStringModelSchema,
    LocationUpdateStatus: LocationUpdateStatusSchema,
    NonBlankString: NonBlankStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PortNumber: PortNumberSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UnsupportedRegionException: UnsupportedRegionExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeFleetPortSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDescribefleetportsettingsModel.DescribeFleetPortSettingsHeaders,
    body: 'DescribeFleetPortSettingsInput',
    response: {
      200: 'DescribeFleetPortSettingsOutput',
      480: 'InternalServiceException',
      481: 'NotFoundException',
      482: 'InvalidRequestException',
      483: 'UnauthorizedException',
      484: 'UnsupportedRegionException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves a fleet\'s inbound connection permissions. Connection permissions specify the range of IP addresses and port settings that incoming traffic can use to access server processes in the fleet. Game sessions that are running on instances in the fleet must use connections that fall in this range.</p> <p>This operation can be used in the following ways: </p> <ul> <li> <p>To retrieve the inbound connection permissions for a fleet, identify the fleet\'s unique identifier. </p> </li> <li> <p>To check the status of recent updates to a fleet remote location, specify the fleet ID and a location. Port setting updates can take time to propagate across all locations. </p> </li> </ul> <p>If successful, a set of <code>IpPermission</code> objects is returned for the requested fleet ID. When a location is specified, a pending status is included. If the requested fleet has been deleted, the result set is empty.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
      operationId: 'DescribeFleetPortSettings',
    },
  })
