import { Elysia } from 'elysia'
import {
  ArnSchema,
  InternalExceptionSchema,
  LimitMax100Schema,
  ListReplaysRequestSchema,
  ListReplaysResponseSchema,
  NextTokenSchema,
  ReplaySchema,
  ReplayListSchema,
  ReplayNameSchema,
  ReplayStateSchema,
  ReplayStateReasonSchema,
  TimestampSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsListreplaysModel } from './model'

export const xAmzTargetAwseventsListreplays = new Elysia()
  .model({
    Arn: ArnSchema,
    InternalException: InternalExceptionSchema,
    LimitMax100: LimitMax100Schema,
    ListReplaysRequest: ListReplaysRequestSchema,
    ListReplaysResponse: ListReplaysResponseSchema,
    NextToken: NextTokenSchema,
    Replay: ReplaySchema,
    ReplayList: ReplayListSchema,
    ReplayName: ReplayNameSchema,
    ReplayState: ReplayStateSchema,
    ReplayStateReason: ReplayStateReasonSchema,
    Timestamp: TimestampSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.ListReplays', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsListreplaysModel.ListReplaysHeaders,
    body: 'ListReplaysRequest',
    response: { 200: 'ListReplaysResponse', 480: 'InternalException' },
    detail: {
      tags: [],
      description:
        'Lists your replays. You can either list all the replays or you can provide a prefix to match to the replay names. Filter parameters are exclusive.',
      operationId: 'ListReplays',
    },
  })
