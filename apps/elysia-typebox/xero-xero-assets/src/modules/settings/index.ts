import { Elysia, t } from 'elysia'
import { SettingSchema } from '../../components/schemas'
import { SettingsModel } from './model'

export const settings = new Elysia()
  .model({ Setting: SettingSchema })
  .get('/Settings', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: SettingsModel.getAssetSettingsHeaders,
    response: { 200: 'Setting', 400: t.Void() },
    detail: {
      tags: ['Asset'],
      summary: 'searches fixed asset settings',
      description:
        'By passing in the appropriate options, you can search for available fixed asset types in the system',
      operationId: 'getAssetSettings',
      security: [{ OAuth2: ['assets', 'assets.read'] }],
    },
  })
