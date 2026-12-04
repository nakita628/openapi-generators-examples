import { Elysia } from 'elysia'
import { SettingsSchema } from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({ Settings: SettingsSchema })
  .get('/settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.GetSettingsHeaders,
    response: { 200: 'Settings' },
    detail: {
      tags: ['Settings'],
      summary: 'Get Subscriptions Settings',
      description: 'Lists the current Subscriptions settings in your store.',
      operationId: 'GetSettings',
    },
  })
  .post('/settings', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.EditSettingsHeaders,
    body: 'Settings',
    response: { 200: 'Settings' },
    detail: {
      tags: ['Settings'],
      summary: 'Edit Subscriptions settings',
      description: 'Edits Subscriptions settings in your store.',
      operationId: 'EditSettings',
    },
  })
