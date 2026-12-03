import { Elysia } from 'elysia'
import { ErrorSchema, OrgResponseSchema } from '../../components/schemas'
import { OrgModel } from './model'

export const org = new Elysia()
  .model({ Error: ErrorSchema, OrgResponse: OrgResponseSchema })
  .get('/org', () => { throw new Error('Not implemented') }, {
    response: { 200: 'OrgResponse', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: {
      tags: ['Organisation'],
      summary: 'Gets the current organisation',
      description: 'Returns the current organisation info.',
      operationId: 'getOrg',
    },
  })
