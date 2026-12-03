import { Elysia } from 'elysia'
import { SettingsModel } from './model'

export const settings = new Elysia().get('/settings', () => { throw new Error('Not implemented') }, {
  response: { 200: SettingsModel.getSettingsResponse200 },
  detail: {
    tags: ['general'],
    summary: 'Retrieve some of the public settings of the server.',
    description:
      'Use this endpoint to configure parts of any authentication UIs depending on the configured settings.\n',
    operationId: 'getSettings',
    security: [{ APIKeyAuth: [] }],
  },
})
