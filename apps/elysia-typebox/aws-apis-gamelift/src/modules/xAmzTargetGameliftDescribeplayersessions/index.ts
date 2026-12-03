import { Elysia } from 'elysia'
import {
  ArnStringModelSchema,
  DescribePlayerSessionsInputSchema,
  DescribePlayerSessionsOutputSchema,
  DnsNameSchema,
  FleetArnSchema,
  FleetIdSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  IpAddressSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  PlayerDataSchema,
  PlayerSessionSchema,
  PlayerSessionIdSchema,
  PlayerSessionListSchema,
  PlayerSessionStatusSchema,
  PortNumberSchema,
  PositiveIntegerSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribeplayersessionsModel } from './model'

export const xAmzTargetGameliftDescribeplayersessions = new Elysia()
  .model({
    ArnStringModel: ArnStringModelSchema,
    DescribePlayerSessionsInput: DescribePlayerSessionsInputSchema,
    DescribePlayerSessionsOutput: DescribePlayerSessionsOutputSchema,
    DnsName: DnsNameSchema,
    FleetArn: FleetArnSchema,
    FleetId: FleetIdSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    IpAddress: IpAddressSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PlayerData: PlayerDataSchema,
    PlayerSession: PlayerSessionSchema,
    PlayerSessionId: PlayerSessionIdSchema,
    PlayerSessionList: PlayerSessionListSchema,
    PlayerSessionStatus: PlayerSessionStatusSchema,
    PortNumber: PortNumberSchema,
    PositiveInteger: PositiveIntegerSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribePlayerSessions', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftDescribeplayersessionsModel.DescribePlayerSessionsQuery,
    headers: XAmzTargetGameliftDescribeplayersessionsModel.DescribePlayerSessionsHeaders,
    body: 'DescribePlayerSessionsInput',
    response: {
      200: 'DescribePlayerSessionsOutput',
      480: 'InternalServiceException',
      481: 'NotFoundException',
      482: 'InvalidRequestException',
      483: 'UnauthorizedException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves properties for one or more player sessions. </p> <p>This action can be used in the following ways: </p> <ul> <li> <p>To retrieve a specific player session, provide the player session ID only.</p> </li> <li> <p>To retrieve all player sessions in a game session, provide the game session ID only.</p> </li> <li> <p>To retrieve all player sessions for a specific player, provide a player ID only.</p> </li> </ul> <p>To request player sessions, specify either a player session ID, game session ID, or player ID. You can filter this request by player session status. Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a <code>PlayerSession</code> object is returned for each session that matches the request.</p> <p> <b>Related actions</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/reference-awssdk.html#reference-awssdk-resources-fleets">All APIs by task</a> </p>',
      operationId: 'DescribePlayerSessions',
    },
  })
