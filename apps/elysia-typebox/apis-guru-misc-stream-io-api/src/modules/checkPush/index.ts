import { Elysia } from 'elysia'
import {
  APIErrorSchema,
  CheckPushRequestSchema,
  CheckPushResponseSchema,
  DeviceErrorInfoSchema,
  PushNotificationSettingsRequestSchema,
  UserObjectRequestSchema,
} from '../../components/schemas'
import { CheckPushModel } from './model'

export const checkPush = new Elysia()
  .model({
    APIError: APIErrorSchema,
    CheckPushRequest: CheckPushRequestSchema,
    CheckPushResponse: CheckPushResponseSchema,
    DeviceErrorInfo: DeviceErrorInfoSchema,
    PushNotificationSettingsRequest: PushNotificationSettingsRequestSchema,
    UserObjectRequest: UserObjectRequestSchema,
  })
  .post('/check_push', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CheckPushRequest',
    response: { 201: 'CheckPushResponse', 400: 'APIError', 429: 'APIError' },
    detail: {
      tags: ['Settings', 'Testing'],
      summary: 'Check push',
      description:
        'Sends a test message via push, this is a test endpoint to verify your push settings',
      operationId: 'CheckPush',
    },
  })
