import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteRoomRequestSchema,
  DeleteRoomResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeleteroomModel } from './model'

export const xAmzTargetAlexaforbusinessDeleteroom = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteRoomRequest: DeleteRoomRequestSchema,
    DeleteRoomResponse: DeleteRoomResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteRoom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessDeleteroomModel.DeleteRoomHeaders,
    body: 'DeleteRoomRequest',
    response: {
      200: 'DeleteRoomResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: { tags: [], description: 'Deletes a room by the room ARN.', operationId: 'DeleteRoom' },
  })
