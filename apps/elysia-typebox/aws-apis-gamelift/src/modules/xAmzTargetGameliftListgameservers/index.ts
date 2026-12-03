import { Elysia } from 'elysia'
import {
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
  GameServersSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  ListGameServersInputSchema,
  ListGameServersOutputSchema,
  NonZeroAndMaxStringSchema,
  PositiveIntegerSchema,
  SortOrderSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftListgameserversModel } from './model'

export const xAmzTargetGameliftListgameservers = new Elysia()
  .model({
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
    GameServers: GameServersSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    ListGameServersInput: ListGameServersInputSchema,
    ListGameServersOutput: ListGameServersOutputSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    PositiveInteger: PositiveIntegerSchema,
    SortOrder: SortOrderSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.ListGameServers', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftListgameserversModel.ListGameServersQuery,
    headers: XAmzTargetGameliftListgameserversModel.ListGameServersHeaders,
    body: 'ListGameServersInput',
    response: {
      200: 'ListGameServersOutput',
      480: 'InvalidRequestException',
      481: 'UnauthorizedException',
      482: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Retrieves information on all game servers that are currently active in a specified game server group. You can opt to sort the list by game server age. Use the pagination parameters to retrieve results in a set of sequential segments. </p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
      operationId: 'ListGameServers',
    },
  })
