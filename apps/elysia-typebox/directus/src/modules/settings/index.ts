import { Elysia } from 'elysia'
import { ErrorSchema, SettingsSchema } from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({ Error: ErrorSchema, Settings: SettingsSchema })
  .get('/settings', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsModel.getSettingsQuery,
    response: {
      200: SettingsModel.getSettingsResponse200,
      401: SettingsModel.getSettingsResponse401,
      404: SettingsModel.getSettingsResponse404,
    },
    detail: {
      tags: ['Settings'],
      summary: 'Retrieve Settings',
      description: 'List the settings.',
      operationId: 'getSettings',
    },
  })
  .patch('/settings', ({ body }) => { throw new Error('Not implemented') }, {
    body: SettingsModel.updateSettingBody,
    response: {
      200: SettingsModel.updateSettingResponse200,
      401: SettingsModel.updateSettingResponse401,
      404: SettingsModel.updateSettingResponse404,
    },
    detail: {
      tags: ['Settings'],
      summary: 'Update Settings',
      description: 'Update the settings',
      operationId: 'updateSetting',
    },
  })
