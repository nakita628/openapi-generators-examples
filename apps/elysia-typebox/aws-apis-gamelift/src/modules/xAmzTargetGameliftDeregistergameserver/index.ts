import { Elysia, t } from 'elysia'
import {
  DeregisterGameServerInputSchema,
  GameServerGroupNameOrArnSchema,
  GameServerIdSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NotFoundExceptionSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDeregistergameserverModel } from './model'

export const xAmzTargetGameliftDeregistergameserver = new Elysia()
  .model({
    DeregisterGameServerInput: DeregisterGameServerInputSchema,
    GameServerGroupNameOrArn: GameServerGroupNameOrArnSchema,
    GameServerId: GameServerIdSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DeregisterGameServer', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetGameliftDeregistergameserverModel.DeregisterGameServerHeaders,
    body: 'DeregisterGameServerInput',
    response: {
      200: t.Void(),
      480: 'InvalidRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Removes the game server from a game server group. As a result of this operation, the deregistered game server can no longer be claimed and will not be returned in a list of active game servers. </p> <p>To deregister a game server, specify the game server group and game server ID. If successful, this operation emits a CloudWatch event with termination timestamp and reason.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
      operationId: 'DeregisterGameServer',
    },
  })
