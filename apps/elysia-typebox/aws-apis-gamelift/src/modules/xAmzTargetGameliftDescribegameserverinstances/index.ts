import { Elysia } from 'elysia'
import {
  DescribeGameServerInstancesInputSchema,
  DescribeGameServerInstancesOutputSchema,
  GameServerGroupArnSchema,
  GameServerGroupNameSchema,
  GameServerGroupNameOrArnSchema,
  GameServerInstanceSchema,
  GameServerInstanceIdSchema,
  GameServerInstanceIdsSchema,
  GameServerInstanceStatusSchema,
  GameServerInstancesSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  PositiveIntegerSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribegameserverinstancesModel } from './model'

export const xAmzTargetGameliftDescribegameserverinstances = new Elysia()
  .model({
    DescribeGameServerInstancesInput: DescribeGameServerInstancesInputSchema,
    DescribeGameServerInstancesOutput: DescribeGameServerInstancesOutputSchema,
    GameServerGroupArn: GameServerGroupArnSchema,
    GameServerGroupName: GameServerGroupNameSchema,
    GameServerGroupNameOrArn: GameServerGroupNameOrArnSchema,
    GameServerInstance: GameServerInstanceSchema,
    GameServerInstanceId: GameServerInstanceIdSchema,
    GameServerInstanceIds: GameServerInstanceIdsSchema,
    GameServerInstanceStatus: GameServerInstanceStatusSchema,
    GameServerInstances: GameServerInstancesSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PositiveInteger: PositiveIntegerSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeGameServerInstances', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftDescribegameserverinstancesModel.DescribeGameServerInstancesQuery,
    headers: XAmzTargetGameliftDescribegameserverinstancesModel.DescribeGameServerInstancesHeaders,
    body: 'DescribeGameServerInstancesInput',
    response: {
      200: 'DescribeGameServerInstancesOutput',
      480: 'InvalidRequestException',
      481: 'NotFoundException',
      482: 'UnauthorizedException',
      483: 'InternalServiceException',
    },
    detail: {
      tags: [],
      description:
        '<p> <b>This operation is used with the Amazon GameLift FleetIQ solution and game server groups.</b> </p> <p>Retrieves status information about the Amazon EC2 instances associated with a Amazon GameLift FleetIQ game server group. Use this operation to detect when instances are active or not available to host new game servers.</p> <p>To request status for all instances in the game server group, provide a game server group ID only. To request status for specific instances, provide the game server group ID and one or more instance IDs. Use the pagination parameters to retrieve results in sequential segments. If successful, a collection of <code>GameServerInstance</code> objects is returned. </p> <p>This operation is not designed to be called with every game server claim request; this practice can cause you to exceed your API limit, which results in errors. Instead, as a best practice, cache the results and refresh your cache no more than once every 10 seconds.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/fleetiqguide/gsg-intro.html">Amazon GameLift FleetIQ Guide</a> </p>',
      operationId: 'DescribeGameServerInstances',
    },
  })
