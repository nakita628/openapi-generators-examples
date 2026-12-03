import { Elysia } from 'elysia'
import {
  ConflictExceptionSchema,
  FleetArnSchema,
  FleetIdSchema,
  FleetIdOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidFleetStatusExceptionSchema,
  InvalidRequestExceptionSchema,
  IpPermissionSchema,
  IpPermissionsListSchema,
  IpProtocolSchema,
  LimitExceededExceptionSchema,
  NonBlankStringSchema,
  NotFoundExceptionSchema,
  PortNumberSchema,
  UnauthorizedExceptionSchema,
  UpdateFleetPortSettingsInputSchema,
  UpdateFleetPortSettingsOutputSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftUpdatefleetportsettingsModel } from './model'

export const xAmzTargetGameliftUpdatefleetportsettings = new Elysia()
  .model({
    ConflictException: ConflictExceptionSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidFleetStatusException: InvalidFleetStatusExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IpPermission: IpPermissionSchema,
    IpPermissionsList: IpPermissionsListSchema,
    IpProtocol: IpProtocolSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    NonBlankString: NonBlankStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PortNumber: PortNumberSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateFleetPortSettingsInput: UpdateFleetPortSettingsInputSchema,
    UpdateFleetPortSettingsOutput: UpdateFleetPortSettingsOutputSchema,
  })
  .post('/#X-Amz-Target=GameLift.UpdateFleetPortSettings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftUpdatefleetportsettingsModel.UpdateFleetPortSettingsHeaders,
    body: 'UpdateFleetPortSettingsInput',
    response: {
      200: 'UpdateFleetPortSettingsOutput',
      480: 'NotFoundException',
      481: 'ConflictException',
      482: 'InvalidFleetStatusException',
      483: 'LimitExceededException',
      484: 'InternalServiceException',
      485: 'InvalidRequestException',
      486: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Updates permissions that allow inbound traffic to connect to game sessions that are being hosted on instances in the fleet. </p> <p>To update settings, specify the fleet ID to be updated and specify the changes to be made. List the permissions you want to add in <code>InboundPermissionAuthorizations</code>, and permissions you want to remove in <code>InboundPermissionRevocations</code>. Permissions to be removed must match existing fleet permissions. </p> <p>If successful, the fleet ID for the updated fleet is returned. For fleets with remote locations, port setting updates can take time to propagate across all locations. You can check the status of updates in each location by calling <code>DescribeFleetPortSettings</code> with a location name.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
      operationId: 'UpdateFleetPortSettings',
    },
  })
