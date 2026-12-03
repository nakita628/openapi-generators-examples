import { Elysia } from 'elysia'
import {
  ArnSchema,
  NameInUseExceptionSchema,
  NotFoundExceptionSchema,
  ProviderCalendarIdSchema,
  RoomDescriptionSchema,
  RoomNameSchema,
  UpdateRoomRequestSchema,
  UpdateRoomResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUpdateroomModel } from './model'

export const xAmzTargetAlexaforbusinessUpdateroom = new Elysia()
  .model({
    Arn: ArnSchema,
    NameInUseException: NameInUseExceptionSchema,
    NotFoundException: NotFoundExceptionSchema,
    ProviderCalendarId: ProviderCalendarIdSchema,
    RoomDescription: RoomDescriptionSchema,
    RoomName: RoomNameSchema,
    UpdateRoomRequest: UpdateRoomRequestSchema,
    UpdateRoomResponse: UpdateRoomResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UpdateRoom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessUpdateroomModel.UpdateRoomHeaders,
    body: 'UpdateRoomRequest',
    response: { 200: 'UpdateRoomResponse', 480: 'NotFoundException', 481: 'NameInUseException' },
    detail: {
      tags: [],
      description: 'Updates room details by room ARN.',
      operationId: 'UpdateRoom',
    },
  })
