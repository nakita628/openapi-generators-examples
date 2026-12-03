import { Elysia } from 'elysia'
import {
  CancelReplayRequestSchema,
  CancelReplayResponseSchema,
  ConcurrentModificationExceptionSchema,
  IllegalStatusExceptionSchema,
  InternalExceptionSchema,
  ReplayArnSchema,
  ReplayNameSchema,
  ReplayStateSchema,
  ReplayStateReasonSchema,
  ResourceNotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwseventsCancelreplayModel } from './model'

export const xAmzTargetAwseventsCancelreplay = new Elysia()
  .model({
    CancelReplayRequest: CancelReplayRequestSchema,
    CancelReplayResponse: CancelReplayResponseSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    IllegalStatusException: IllegalStatusExceptionSchema,
    InternalException: InternalExceptionSchema,
    ReplayArn: ReplayArnSchema,
    ReplayName: ReplayNameSchema,
    ReplayState: ReplayStateSchema,
    ReplayStateReason: ReplayStateReasonSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSEvents.CancelReplay', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwseventsCancelreplayModel.CancelReplayHeaders,
    body: 'CancelReplayRequest',
    response: {
      200: 'CancelReplayResponse',
      480: 'ResourceNotFoundException',
      481: 'ConcurrentModificationException',
      482: 'IllegalStatusException',
      483: 'InternalException',
    },
    detail: { tags: [], description: 'Cancels the specified replay.', operationId: 'CancelReplay' },
  })
