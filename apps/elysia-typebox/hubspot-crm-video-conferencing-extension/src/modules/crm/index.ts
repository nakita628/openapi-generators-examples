import { Elysia, t } from 'elysia'
import { ExternalSettingsSchema } from '../../components/schemas'
import { CrmModel } from './model'

export const crm = new Elysia()
  .model({ ExternalSettings: ExternalSettingsSchema })
  .get('/crm/extensions/videoconferencing/2026-09/settings/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.getCrmExtensionsVideoconferencing202609SettingsAppIdGetByIdParams,
    response: { 200: 'ExternalSettings', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Get settings',
      description: 'Fetch video conference extension settings for your app',
      operationId: 'get-/crm/extensions/videoconferencing/2026-09/settings/{appId}_getById',
      security: [{ developer_hapikey: [] }],
    },
  })
  .put('/crm/extensions/videoconferencing/2026-09/settings/:appId', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: CrmModel.putCrmExtensionsVideoconferencing202609SettingsAppIdReplaceParams,
    body: 'ExternalSettings',
    response: { 200: 'ExternalSettings', default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Create or update settings',
      description: 'Create or update video conference extension settings for your app',
      operationId: 'put-/crm/extensions/videoconferencing/2026-09/settings/{appId}_replace',
      security: [{ developer_hapikey: [] }],
    },
  })
  .delete('/crm/extensions/videoconferencing/2026-09/settings/:appId', ({ params }) => { throw new Error('Not implemented') }, {
    params: CrmModel.deleteCrmExtensionsVideoconferencing202609SettingsAppIdArchiveParams,
    response: { 204: t.Void(), default: t.Void() },
    detail: {
      tags: ['Basic'],
      summary: 'Delete settings',
      description: 'Delete video conference extension settings for your app',
      operationId: 'delete-/crm/extensions/videoconferencing/2026-09/settings/{appId}_archive',
      security: [{ developer_hapikey: [] }],
    },
  })
