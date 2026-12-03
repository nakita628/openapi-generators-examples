import { Elysia, t } from 'elysia'
import { SettingsChangeEntitySchema } from '../../components/schemas'
import { SettingsChangesModel } from './model'

export const settingsChanges = new Elysia()
  .model({ SettingsChangeEntity: SettingsChangeEntitySchema })
  .get('/settings_changes', ({ query }) => { throw new Error('Not implemented') }, {
    query: SettingsChangesModel.GetSettingsChangesQuery,
    response: {
      200: SettingsChangesModel.GetSettingsChangesResponse200,
      400: t.Void(),
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      409: t.Void(),
      412: t.Void(),
      422: t.Void(),
      423: t.Void(),
      429: t.Void(),
    },
    detail: {
      tags: ['settings_changes'],
      summary: 'List Settings Changes',
      description: 'List Settings Changes',
      operationId: 'GetSettingsChanges',
    },
  })
