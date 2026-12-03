import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  ConnectRequestSchema,
  DeviceFieldsSchema,
  PushNotificationSettingsSchema,
  UserObjectSchema,
} from '../../components/schemas'
import { ConnectModel } from './model'

export const connect = new Elysia()
  .model({
    APIError: APIErrorSchema,
    ConnectRequest: ConnectRequestSchema,
    DeviceFields: DeviceFieldsSchema,
    PushNotificationSettings: PushNotificationSettingsSchema,
    UserObject: UserObjectSchema,
  })
  .get('/connect', ({ query }) => { throw new Error('Not implemented') }, {
    query: ConnectModel.ConnectQuery,
    response: { 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users'],
      summary: 'Connect (WebSocket)',
      description: 'Establishes WebSocket connection for user',
      operationId: 'Connect',
    },
  })
