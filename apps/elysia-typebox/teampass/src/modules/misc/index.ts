import { Elysia, t } from 'elysia'
import { MiscModel } from './model'

export const misc = new Elysia()
  .get('/misc/refreshExtensionSettings', () => { throw new Error('Not implemented') }, {
    response: {
      200: MiscModel.miscRefreshExtensionSettingsResponse200,
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get browser extension connection settings',
      operationId: 'miscRefreshExtensionSettings',
    },
  })
  .post('/misc/refreshExtensionSettings', () => { throw new Error('Not implemented') }, {
    response: {
      200: MiscModel.miscRefreshExtensionSettingsPostResponse200,
      405: t.Void(),
      429: t.Void(),
      500: t.Void(),
    },
    detail: {
      tags: [],
      summary: 'Get browser extension connection settings (POST variant)',
      operationId: 'miscRefreshExtensionSettingsPost',
    },
  })
