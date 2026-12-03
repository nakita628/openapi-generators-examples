import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  GuestRequestSchema,
  GuestResponseSchema,
  PushNotificationSettingsSchema,
  PushNotificationSettingsRequestSchema,
  UserObjectSchema,
  UserObjectRequestSchema,
} from '../../components/schemas'
import { GuestModel } from './model'

export const guest = new Elysia()
  .model({
    APIError: APIErrorSchema,
    GuestRequest: GuestRequestSchema,
    GuestResponse: GuestResponseSchema,
    PushNotificationSettings: PushNotificationSettingsSchema,
    PushNotificationSettingsRequest: PushNotificationSettingsRequestSchema,
    UserObject: UserObjectSchema,
    UserObjectRequest: UserObjectRequestSchema,
  })
  .post('/guest', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'GuestRequest',
    response: { 201: 'GuestResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Users'],
      summary: 'Create guest',
      description: 'Creates guest user',
      operationId: 'CreateGuest',
    },
  })
