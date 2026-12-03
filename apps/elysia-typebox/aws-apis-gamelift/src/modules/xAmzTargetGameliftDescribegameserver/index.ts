import { Elysia } from 'elysia'
import {
  DescribeGameServerInputSchema,
  DescribeGameServerOutputSchema,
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
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribegameserverModel } from './model'

export const xAmzTargetGameliftDescribegameserver = new Elysia()
  .model({
    DescribeGameServerInput: DescribeGameServerInputSchema,
    DescribeGameServerOutput: DescribeGameServerOutputSchema,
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
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeGameServer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDescribegameserverModel.DescribeGameServerHeaders,
    body: 'DescribeGameServerInput',
    response: {
      200: 'DescribeGameServerOutput',
      480: 'InvalidRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Retrieves information for a registered game server. Information includes game server status, health check info, and the instance that the game server is running on. </p> <p>To retrieve game server information, specify the game server ID. If successful, the requested game server object is returned. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
      operationId: 'DescribeGameServer',
    },
  })
