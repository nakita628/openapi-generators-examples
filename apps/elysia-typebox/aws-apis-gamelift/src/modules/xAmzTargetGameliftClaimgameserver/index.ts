import { Elysia } from 'elysia'
import {
  ClaimGameServerInputSchema,
  ClaimGameServerOutputSchema,
  ConflictExceptionSchema,
  GameServerSchema,
  GameServerClaimStatusSchema,
  GameServerConnectionInfoSchema,
  GameServerDataSchema,
  GameServerGroupArnSchema,
  GameServerGroupNameSchema,
  GameServerGroupNameOrArnSchema,
  GameServerIdSchema,
  GameServerInstanceIdSchema,
  GameServerUtilizationStatusSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  OutOfCapacityExceptionSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftClaimgameserverModel } from './model'

export const xAmzTargetGameliftClaimgameserver = new Elysia()
  .model({
    ClaimGameServerInput: ClaimGameServerInputSchema,
    ClaimGameServerOutput: ClaimGameServerOutputSchema,
    ConflictException: ConflictExceptionSchema,
    GameServer: GameServerSchema,
    GameServerClaimStatus: GameServerClaimStatusSchema,
    GameServerConnectionInfo: GameServerConnectionInfoSchema,
    GameServerData: GameServerDataSchema,
    GameServerGroupArn: GameServerGroupArnSchema,
    GameServerGroupName: GameServerGroupNameSchema,
    GameServerGroupNameOrArn: GameServerGroupNameOrArnSchema,
    GameServerId: GameServerIdSchema,
    GameServerInstanceId: GameServerInstanceIdSchema,
    GameServerUtilizationStatus: GameServerUtilizationStatusSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    OutOfCapacityException: OutOfCapacityExceptionSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.ClaimGameServer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftClaimgameserverModel.ClaimGameServerHeaders,
    body: 'ClaimGameServerInput',
    response: {
      200: 'ClaimGameServerOutput',
      480: 'InvalidRequestException',
      481: 'NotFoundException',
      482: 'ConflictException',
      483: 'OutOfCapacityException',
      484: 'UnauthorizedException',
      485: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Locates an available game server and temporarily reserves it to host gameplay and players. This operation is called from a game client or client service (such as a matchmaker) to request hosting resources for a new game session. In response, Amazon GameLift FleetIQ locates an available game server, places it in <code>CLAIMED</code> status for 60 seconds, and returns connection information that players can use to connect to the game server. </p> <p>To claim a game server, identify a game server group. You can also specify a game server ID, although this approach bypasses Amazon GameLift FleetIQ placement optimization. Optionally, include game data to pass to the game server at the start of a game session, such as a game map or player information. </p> <p>When a game server is successfully claimed, connection information is returned. A claimed game server\'s utilization status remains <code>AVAILABLE</code> while the claim status is set to <code>CLAIMED</code> for up to 60 seconds. This time period gives the game server time to update its status to <code>UTILIZED</code> after players join. If the game server\'s status is not updated within 60 seconds, the game server reverts to unclaimed status and is available to be claimed by another request. The claim time period is a fixed value and is not configurable.</p> <p>If you try to claim a specific game server, this request will fail in the following cases:</p> <ul> <li> <p>If the game server utilization status is <code>UTILIZED</code>.</p> </li> <li> <p>If the game server claim status is <code>CLAIMED</code>.</p> </li> </ul> <note> <p>When claiming a specific game server, this request will succeed even if the game server is running on an instance in <code>DRAINING</code> status. To avoid this, first check the instance status by calling <a href="https://docs.aws.amazon.com/gamelift/latest/apireference/API_DescribeGameServerInstances.html">DescribeGameServerInstances</a> .</p> </note> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
      operationId: 'ClaimGameServer',
    },
  })
