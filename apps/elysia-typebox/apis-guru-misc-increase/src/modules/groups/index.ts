import { Elysia } from 'elysia'
import { ErrorSchema, GroupSchema } from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({ Error: ErrorSchema, Group: GroupSchema })
  .get('/groups/current', () => { throw new Error('Not implemented') }, {
    response: { 200: 'Group', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Retrieve Group details',
      description: 'Returns details for the currently authenticated Group.',
      operationId: 'retrieve_group_details',
    },
  })
