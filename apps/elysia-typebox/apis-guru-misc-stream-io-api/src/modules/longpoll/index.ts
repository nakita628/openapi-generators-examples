import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ConnectRequestSchema,
  DeviceFieldsSchema,
  PushNotificationSettingsSchema,
  UserObjectSchema,
} from '../../components/schemas'
import { LongpollModel } from './model'

export const longpoll = new Elysia()
  .model({
    APIError: APIErrorSchema,
    ConnectRequest: ConnectRequestSchema,
    DeviceFields: DeviceFieldsSchema,
    PushNotificationSettings: PushNotificationSettingsSchema,
    UserObject: UserObjectSchema,
  })
  .get('/longpoll', ({ query }) => { throw new Error('Not implemented') }, {
    query: LongpollModel.LongPollQuery,
    response: { 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users'],
      summary: 'Long Poll (Transport)',
      description: 'WebSocket fallback transport endpoint',
      operationId: 'LongPoll',
    },
  })
