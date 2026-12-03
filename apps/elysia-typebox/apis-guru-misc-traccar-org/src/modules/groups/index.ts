import { Elysia, t } from 'elysia'
import { GroupSchema } from '../../components/schemas'
import { GroupsModel } from './model'

export const groups = new Elysia()
  .model({ Group: GroupSchema })
  .get('/groups', ({ query }) => { throw new Error('Not implemented') }, {
    query: GroupsModel.getGroupsQuery,
    response: { 200: GroupsModel.getGroupsResponse200 },
    detail: {
      tags: ['Groups'],
      summary: 'Fetch a list of Groups',
      description: 'Without any params, returns a list of the Groups the user belongs to',
      operationId: 'getGroups',
    },
  })
  .post('/groups', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Group',
    response: { 200: 'Group', 400: t.Void() },
    detail: { tags: ['Groups'], summary: 'Create a Group', operationId: 'postGroups' },
  })
  .put('/groups/:id', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.putGroupsByIdParams,
    body: 'Group',
    response: { 200: 'Group' },
    detail: { tags: ['Groups'], summary: 'Update a Group', operationId: 'putGroupsById' },
  })
  .delete('/groups/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: GroupsModel.deleteGroupsByIdParams,
    response: { 204: t.Void() },
    detail: { tags: ['Groups'], summary: 'Delete a Group', operationId: 'deleteGroupsById' },
  })
