import { Elysia, t } from 'elysia'
import { GetSettingsModel } from './model'

export const getSettings = new Elysia().get('/get_settings', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: { tags: [], summary: 'get notification settings', operationId: 'getGet_settings' },
})
