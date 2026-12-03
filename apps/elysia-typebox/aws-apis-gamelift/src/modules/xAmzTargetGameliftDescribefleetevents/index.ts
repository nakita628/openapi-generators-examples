import { Elysia } from 'elysia'
import {
  DescribeFleetEventsInputSchema,
  DescribeFleetEventsOutputSchema,
  EventSchema,
  EventCodeSchema,
  EventListSchema,
  FleetIdOrArnSchema,
  InternalServiceExceptionSchema,
  InvalidRequestExceptionSchema,
  NonEmptyStringSchema,
  NonZeroAndMaxStringSchema,
  NotFoundExceptionSchema,
  PositiveIntegerSchema,
  TimestampSchema,
  UnauthorizedExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetGameliftDescribefleeteventsModel } from './model'

export const xAmzTargetGameliftDescribefleetevents = new Elysia()
  .model({
    DescribeFleetEventsInput: DescribeFleetEventsInputSchema,
    DescribeFleetEventsOutput: DescribeFleetEventsOutputSchema,
    Event: EventSchema,
    EventCode: EventCodeSchema,
    EventList: EventListSchema,
    FleetIdOrArn: FleetIdOrArnSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    InvalidRequestException: InvalidRequestExceptionSchema,
    NonEmptyString: NonEmptyStringSchema,
    NonZeroAndMaxString: NonZeroAndMaxStringSchema,
    NotFoundException: NotFoundExceptionSchema,
    PositiveInteger: PositiveIntegerSchema,
    Timestamp: TimestampSchema,
    UnauthorizedException: UnauthorizedExceptionSchema,
  })
  .post('/#X-Amz-Target=GameLift.DescribeFleetEvents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetGameliftDescribefleeteventsModel.DescribeFleetEventsQuery,
    headers: XAmzTargetGameliftDescribefleeteventsModel.DescribeFleetEventsHeaders,
    body: 'DescribeFleetEventsInput',
    response: {
      200: 'DescribeFleetEventsOutput',
      480: 'NotFoundException',
      481: 'InternalServiceException',
      482: 'UnauthorizedException',
      483: 'InvalidRequestException',
    },
    detail: {
      tags: [],
      description:
        '<p>Retrieves entries from a fleet\'s event log. Fleet events are initiated by changes in status, such as during fleet creation and termination, changes in capacity, etc. If a fleet has multiple locations, events are also initiated by changes to status and capacity in remote locations. </p> <p>You can specify a time range to limit the result set. Use the pagination parameters to retrieve results as a set of sequential pages. </p> <p>If successful, a collection of event log entries matching the request are returned.</p> <p> <b>Learn more</b> </p> <p> <a href="https://docs.aws.amazon.com/gamelift/latest/developerguide/fleets-intro.html">Setting up Amazon GameLift fleets</a> </p>',
      operationId: 'DescribeFleetEvents',
    },
  })
