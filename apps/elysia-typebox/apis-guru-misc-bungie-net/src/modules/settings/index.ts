import { Elysia, t } from 'elysia'
import { SettingsModel } from './model'

export const settings = new Elysia().get('/Settings', () => { throw new Error('Not implemented') }, {
  response: { 200: t.Void() },
  detail: {
    tags: [''],
    description: 'Get the common settings used by the Bungie.Net environment.',
    operationId: '.GetCommonSettings',
  },
})
