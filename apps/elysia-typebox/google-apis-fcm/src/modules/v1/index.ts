import { Elysia } from 'elysia'
import {
  AndroidConfigSchema,
  AndroidFcmOptionsSchema,
  AndroidNotificationSchema,
  ApnsConfigSchema,
  ApnsFcmOptionsSchema,
  ColorSchema,
  FcmOptionsSchema,
  LightSettingsSchema,
  MessageSchema,
  NotificationSchema,
  SendMessageRequestSchema,
  WebpushConfigSchema,
  WebpushFcmOptionsSchema,
} from '../../components/schemas'
import { V1Model } from './model'

export const v1 = new Elysia()
  .model({
    AndroidConfig: AndroidConfigSchema,
    AndroidFcmOptions: AndroidFcmOptionsSchema,
    AndroidNotification: AndroidNotificationSchema,
    ApnsConfig: ApnsConfigSchema,
    ApnsFcmOptions: ApnsFcmOptionsSchema,
    Color: ColorSchema,
    FcmOptions: FcmOptionsSchema,
    LightSettings: LightSettingsSchema,
    Message: MessageSchema,
    Notification: NotificationSchema,
    SendMessageRequest: SendMessageRequestSchema,
    WebpushConfig: WebpushConfigSchema,
    WebpushFcmOptions: WebpushFcmOptionsSchema,
  })
  .post('/v1/:parent/messages:send', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: V1Model.fcmProjectsMessagesSendParams,
    query: V1Model.fcmProjectsMessagesSendQuery,
    body: 'SendMessageRequest',
    response: { 200: 'Message' },
    detail: {
      tags: ['projects'],
      description: 'Send a message to specified target (a registration token, topic or condition).',
      operationId: 'fcm.projects.messages.send',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
          Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/firebase.messaging'],
          Oauth2c: ['https://www.googleapis.com/auth/firebase.messaging'],
        },
      ],
    },
  })
