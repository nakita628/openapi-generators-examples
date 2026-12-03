import { Elysia, t } from 'elysia'
import {
  BaseAPIResponseSchema,
  EventSchema,
  MessageEventSchema,
  ModerationConnectedClientSchema,
  ModerationUserDetailsSchema,
  UserSchema,
  UserEventSchema,
  UserMessageSchema,
  UserWithDisabledReasonSchema,
} from '../../components/schemas'
import { ModerationModel } from './model'

export const moderation = new Elysia()
  .model({
    BaseAPIResponse: BaseAPIResponseSchema,
    Event: EventSchema,
    MessageEvent: MessageEventSchema,
    ModerationConnectedClient: ModerationConnectedClientSchema,
    ModerationUserDetails: ModerationUserDetailsSchema,
    User: UserSchema,
    UserEvent: UserEventSchema,
    UserMessage: UserMessageSchema,
    UserWithDisabledReason: UserWithDisabledReasonSchema,
  })
  .get('/moderation/chat/user/:userId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: ModerationModel.GetUserDetailsParams,
    query: ModerationModel.GetUserDetailsQuery,
    response: {
      200: 'ModerationUserDetails',
      401: t.Void(),
      404: t.Void(),
      default: 'BaseAPIResponse',
    },
    detail: { tags: ['Chat'], summary: "Get a user's details", operationId: 'GetUserDetails' },
  })
