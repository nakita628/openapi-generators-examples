import { Elysia, t } from 'elysia'
import { ErrorSchema } from '../../components/schemas'
import { IncidentsModel } from './model'

export const incidents = new Elysia()
  .model({ Error: ErrorSchema })
  .get('/incidents', ({ query }) => { throw new Error('Not implemented') }, {
    query: IncidentsModel.findIncidentsQuery,
    response: { 200: t.Void(), 401: 'Error' },
    detail: {
      tags: ['Incidents'],
      summary: 'Retrieve the number of incidents',
      description: 'Retrieve the number of incidents.',
      operationId: 'findIncidents',
    },
  })
