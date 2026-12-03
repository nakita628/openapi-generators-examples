import { Elysia, t } from 'elysia'
import { ConferenceSchema } from '../../components/schemas'
import { ConferencesModel } from './model'

export const conferences = new Elysia()
  .model({ Conference: ConferenceSchema })
  .get('/conferences', () => { throw new Error('Not implemented') }, {
    response: { 200: ConferencesModel.getConferencesResponse200, 400: t.Void() },
    detail: {
      tags: ['conferences'],
      summary: 'Conferences',
      description: 'Get conference list',
      operationId: 'getConferences',
    },
  })
