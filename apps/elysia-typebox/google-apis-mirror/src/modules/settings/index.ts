import { Elysia, t } from 'elysia'
import { SettingsModel } from './model'

export const settings = new Elysia().get('/settings/:id', ({ params, query }) => { throw new Error('Not implemented') }, {
  params: SettingsModel.mirrorSettingsGetParams,
  query: SettingsModel.mirrorSettingsGetQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['settings'],
    description: 'Gets a single setting by ID.',
    operationId: 'mirror.settings.get',
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/glass.timeline'],
        Oauth2c: ['https://www.googleapis.com/auth/glass.timeline'],
      },
    ],
  },
})
