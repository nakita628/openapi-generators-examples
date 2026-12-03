import { Elysia } from 'elysia'
import {
  MailBoxBouncesSchema,
  SMTPSettingsSchema,
  SMTPTestSchema,
  SettingsSchema,
} from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({
    MailBoxBounces: MailBoxBouncesSchema,
    SMTPSettings: SMTPSettingsSchema,
    SMTPTest: SMTPTestSchema,
    Settings: SettingsSchema,
  })
  .get('/settings', () => { throw new Error('Not implemented') }, {
    response: { 200: SettingsModel.getSettingsResponse200 },
    detail: {
      tags: ['Settings'],
      description: 'returns settings from DB',
      operationId: 'getSettings',
    },
  })
  .put('/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Settings',
    response: { 200: SettingsModel.updateSettingsResponse200 },
    detail: {
      tags: ['Settings'],
      description: 'returns updated settings from the DB.',
      operationId: 'updateSettings',
    },
  })
  .post('/settings/smtp/test', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SMTPTest',
    response: { 200: SettingsModel.testSMTPSettingsResponse200 },
    detail: {
      tags: ['Settings'],
      description: 'test smtp settings',
      operationId: 'testSMTPSettings',
    },
  })
