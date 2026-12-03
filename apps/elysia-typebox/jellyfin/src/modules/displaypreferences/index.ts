import { Elysia, t } from 'elysia'
import {
  DisplayPreferencesDtoSchema,
  ScrollDirectionSchema,
  SortOrderSchema,
} from '../../components/schemas'
import { DisplaypreferencesModel } from './model'

export const displaypreferences = new Elysia()
  .model({
    DisplayPreferencesDto: DisplayPreferencesDtoSchema,
    ScrollDirection: ScrollDirectionSchema,
    SortOrder: SortOrderSchema,
  })
  .get('/DisplayPreferences/:displayPreferencesId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: DisplaypreferencesModel.GetDisplayPreferencesParams,
    query: DisplaypreferencesModel.GetDisplayPreferencesQuery,
    response: { 200: 'DisplayPreferencesDto', 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DisplayPreference'],
      summary: 'Get Display Preferences.',
      operationId: 'GetDisplayPreferences',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
  .post('/DisplayPreferences/:displayPreferencesId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: DisplaypreferencesModel.UpdateDisplayPreferencesParams,
    query: DisplaypreferencesModel.UpdateDisplayPreferencesQuery,
    body: DisplaypreferencesModel.UpdateDisplayPreferencesBody,
    response: { 204: t.Void(), 401: t.Void(), 403: t.Void(), 503: t.Void() },
    detail: {
      tags: ['DisplayPreference'],
      summary: 'Update Display Preferences.',
      operationId: 'UpdateDisplayPreferences',
      security: [{ CustomAuthentication: ['DefaultAuthorization'] }],
    },
  })
