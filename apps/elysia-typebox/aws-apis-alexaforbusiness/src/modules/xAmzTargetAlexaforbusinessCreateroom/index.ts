import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  ArnSchema,
  ClientRequestTokenSchema,
  CreateRoomRequestSchema,
  CreateRoomResponseSchema,
  LimitExceededExceptionSchema,
  ProviderCalendarIdSchema,
  RoomDescriptionSchema,
  RoomNameSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessCreateroomModel } from './model'

export const xAmzTargetAlexaforbusinessCreateroom = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    Arn: ArnSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CreateRoomRequest: CreateRoomRequestSchema,
    CreateRoomResponse: CreateRoomResponseSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ProviderCalendarId: ProviderCalendarIdSchema,
    RoomDescription: RoomDescriptionSchema,
    RoomName: RoomNameSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.CreateRoom', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAlexaforbusinessCreateroomModel.CreateRoomHeaders,
    body: 'CreateRoomRequest',
    response: {
      200: 'CreateRoomResponse',
      480: 'AlreadyExistsException',
      481: 'LimitExceededException',
    },
    detail: {
      tags: [],
      description: 'Creates a room with the specified details.',
      operationId: 'CreateRoom',
    },
  })
