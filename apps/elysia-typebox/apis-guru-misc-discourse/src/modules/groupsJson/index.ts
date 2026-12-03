import { Elysia } from 'elysia'
import { GroupsJsonModel } from './model'

export const groupsJson = new Elysia().get('/groups.json', () => { throw new Error('Not implemented') }, {
  response: { 200: GroupsJsonModel.listGroupsResponse200 },
  detail: { tags: ['Groups'], summary: 'List groups', operationId: 'listGroups' },
})
