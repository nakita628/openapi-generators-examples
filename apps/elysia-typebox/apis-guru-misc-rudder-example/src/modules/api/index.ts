import { Elysia } from 'elysia'
import { ChangeRequestSchema } from '../../components/schemas'
import { ApiModel } from './model'

export const api = new Elysia()
  .model({ ChangeRequest: ChangeRequestSchema })
  .get('/api/changeRequests', () => { throw new Error('Not implemented') }, {
    response: { 200: ApiModel.listChangeRequestsResponse200 },
    detail: {
      tags: ['🧩 Change requests'],
      summary: 'List all change requests',
      description: 'List all change requests',
      operationId: 'listChangeRequests',
    },
  })
