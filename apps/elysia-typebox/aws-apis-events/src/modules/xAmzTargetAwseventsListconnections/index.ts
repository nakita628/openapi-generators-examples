import { Elysia } from 'elysia'
import {
  ConnectionSchema,
  ConnectionArnSchema,
  ConnectionAuthorizationTypeSchema,
  ConnectionNameSchema,
  ConnectionResponseListSchema,
  ConnectionStateSchema,
  ConnectionStateReasonSchema,
  InternalExceptionSchema,
  LimitMax100Schema,
  ListConnectionsRequestSchema,
  ListConnectionsResponseSchema,
  NextTokenSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListconnectionsModel } from './model'

export const xAmzTargetAwseventsListconnections = new Elysia()
  .model({
    Connection: ConnectionSchema,
    ConnectionArn: ConnectionArnSchema,
    ConnectionAuthorizationType: ConnectionAuthorizationTypeSchema,
    ConnectionName: ConnectionNameSchema,
    ConnectionResponseList: ConnectionResponseListSchema,
    ConnectionState: ConnectionStateSchema,
    ConnectionStateReason: ConnectionStateReasonSchema,
    InternalException: InternalExceptionSchema,
    LimitMax100: LimitMax100Schema,
    ListConnectionsRequest: ListConnectionsRequestSchema,
    ListConnectionsResponse: ListConnectionsResponseSchema,
    NextToken: NextTokenSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListConnections', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsListconnectionsModel.ListConnectionsHeaders,
    body: 'ListConnectionsRequest',
    response: { 200: 'ListConnectionsResponse', 480: 'InternalException' },
    detail: {
      tags: [],
      description: 'Retrieves a list of connections from the account.',
      operationId: 'ListConnections',
    },
  })
