import { Elysia } from 'elysia'
import {
  DescribeEventsRequestSchema,
  DescribeEventsResponseSchema,
  InvalidNextTokenExceptionSchema,
  MaxResultsSchema,
  NextTokenSchema,
  ResourceNotFoundExceptionSchema,
  ServerEventSchema,
  ServerEventsSchema,
  ServerNameSchema,
  StringSchema,
  TimestampSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetOpsworkscmV20161101DescribeeventsModel } from './model'

export const xAmzTargetOpsworkscmV20161101Describeevents = new Elysia()
  .model({
    DescribeEventsRequest: DescribeEventsRequestSchema,
    DescribeEventsResponse: DescribeEventsResponseSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    ServerEvent: ServerEventSchema,
    ServerEvents: ServerEventsSchema,
    ServerName: ServerNameSchema,
    String: StringSchema,
    Timestamp: TimestampSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/#X-Amz-Target=OpsWorksCM_V2016_11_01.DescribeEvents', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetOpsworkscmV20161101DescribeeventsModel.DescribeEventsQuery,
    headers: XAmzTargetOpsworkscmV20161101DescribeeventsModel.DescribeEventsHeaders,
    body: 'DescribeEventsRequest',
    response: {
      200: 'DescribeEventsResponse',
      480: 'ValidationException',
      481: 'InvalidNextTokenException',
      482: 'ResourceNotFoundException',
    },
    detail: {
      tags: [],
      description:
        '<p> Describes events for a specified server. Results are ordered by time, with newest events first. </p> <p> This operation is synchronous. </p> <p> A <code>ResourceNotFoundException</code> is thrown when the server does not exist. A <code>ValidationException</code> is raised when parameters of the request are not valid. </p>',
      operationId: 'DescribeEvents',
    },
  })
