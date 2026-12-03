import { Elysia } from 'elysia'
import {
  ArnSchema,
  GetRoomRequestSchema,
  GetRoomResponseSchema,
  NotFoundExceptionSchema,
  ProviderCalendarIdSchema,
  RoomSchema,
  RoomDescriptionSchema,
  RoomNameSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessGetroomModel } from './model'

export const xAmzTargetAlexaforbusinessGetroom = new Elysia()
  .model({
    Arn: ArnSchema,
    GetRoomRequest: GetRoomRequestSchema,
    GetRoomResponse: GetRoomResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
    ProviderCalendarId: ProviderCalendarIdSchema,
    Room: RoomSchema,
    RoomDescription: RoomDescriptionSchema,
    RoomName: RoomNameSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.GetRoom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessGetroomModel.GetRoomHeaders,
    body: 'GetRoomRequest',
    response: { 200: 'GetRoomResponse', 480: 'NotFoundException' },
    detail: { tags: [], description: 'Gets room details by room ARN.', operationId: 'GetRoom' },
  })
