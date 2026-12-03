import { Elysia } from 'elysia'
import {
  GameServerSchema,
  GameServerClaimStatusSchema,
  GameServerConnectionInfoSchema,
  GameServerDataSchema,
  GameServerGroupArnSchema,
  GameServerGroupNameSchema,
  GameServerGroupNameOrArnSchema,
  GameServerHealthCheckSchema,
  GameServerIdSchema,
  GameServerInstanceIdSchema,
  GameServerUtilizationStatusSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
  UpdateGameServerInputSchema,
  UpdateGameServerOutputSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftUpdategameserverModel } from './model'

export const xAmzTargetGameliftUpdategameserver = new Elysia()
  .model({
    GameServer: GameServerSchema,
    GameServerClaimStatus: GameServerClaimStatusSchema,
    GameServerConnectionInfo: GameServerConnectionInfoSchema,
    GameServerData: GameServerDataSchema,
    GameServerGroupArn: GameServerGroupArnSchema,
    GameServerGroupName: GameServerGroupNameSchema,
    GameServerGroupNameOrArn: GameServerGroupNameOrArnSchema,
    GameServerHealthCheck: GameServerHealthCheckSchema,
    GameServerId: GameServerIdSchema,
    GameServerInstanceId: GameServerInstanceIdSchema,
    GameServerUtilizationStatus: GameServerUtilizationStatusSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
    UpdateGameServerInput: UpdateGameServerInputSchema,
    UpdateGameServerOutput: UpdateGameServerOutputSchema,
  })
  .post('/#X-Amz-Target=GameLift.UpdateGameServer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftUpdategameserverModel.UpdateGameServerHeaders,
    body: 'UpdateGameServerInput',
    response: {
      200: 'UpdateGameServerOutput',
      480: 'InvalidRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Updates information about a registered game server to help Amazon GameLift FleetIQ to track game server availability. This operation is called by a game server process that is running on an instance in a game server group. </p> <p>Use this operation to update the following types of game server information. You can make all three types of updates in the same request:</p> <ul> <li> <p>To update the game server\'s utilization status, identify the game server and game server group and specify the current utilization status. Use this status to identify when game servers are currently hosting games and when they are available to be claimed.</p> </li> <li> <p>To report health status, identify the game server and game server group and set health check to <code>HEALTHY</code>. If a game server does not report health status for a certain length of time, the game server is no longer considered healthy. As a result, it will be eventually deregistered from the game server group to avoid affecting utilization metrics. The best practice is to report health every 60 seconds.</p> </li> <li> <p>To change game server metadata, provide updated game server data.</p> </li> </ul> <p>Once a game server is successfully updated, the relevant statuses and timestamps are updated.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
      operationId: 'UpdateGameServer',
    },
  })
