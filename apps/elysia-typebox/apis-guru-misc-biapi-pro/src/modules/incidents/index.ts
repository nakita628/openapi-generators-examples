import { Elysia, t } from 'elysia'
import { IncidentsModel } from './model'

export const incidents = new Elysia().get('/incidents', ({ query }) => { throw new Error('Not implemented') }, {
  query: IncidentsModel.getIncidentsQuery,
  response: { 200: t.Void() },
  detail: {
    tags: ['Timeline'],
    summary: 'Get incidents logs.',
    description:
      'By default, provide all incidents. Results are paginated. Some filters can be set via query parameters.<br><br>',
    operationId: 'getIncidents',
  },
})
