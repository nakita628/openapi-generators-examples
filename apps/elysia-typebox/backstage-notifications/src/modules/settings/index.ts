import { Elysia, t } from 'elysia'
import {
  ChannelSettingSchema,
  NotificationSettingsSchema,
  OriginSettingSchema,
  TopicSettingSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    ChannelSetting: ChannelSettingSchema,
    NotificationSettings: NotificationSettingsSchema,
    OriginSetting: OriginSettingSchema,
    TopicSetting: TopicSettingSchema,
  })
  .get('/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: 'NotificationSettings', default: t.Void() },
    detail: {
      tags: [],
      description: "Get the current user's notification settings, merged with defaults.",
      operationId: 'GetSettings',
      security: [{}, { JWT: [] }],
    },
  })
  .post('/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'NotificationSettings',
    response: { 200: 'NotificationSettings', default: t.Void() },
    detail: {
      tags: [],
      description: "Update the current user's notification settings.",
      operationId: 'UpdateSettings',
      security: [{}, { JWT: [] }],
    },
  })
