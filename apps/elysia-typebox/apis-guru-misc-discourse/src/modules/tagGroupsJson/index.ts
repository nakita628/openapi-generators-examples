import { Elysia } from 'elysia'
import { TagGroupsJsonModel } from './model'

export const tagGroupsJson = new Elysia()
  .get('/tag_groups.json', () => { throw new Error('Not implemented') }, {
    response: { 200: TagGroupsJsonModel.listTagGroupsResponse200 },
    detail: { tags: ['Tags'], summary: 'Get a list of tag groups', operationId: 'listTagGroups' },
  })
  .post('/tag_groups.json', ({ body }) => { throw new Error('Not implemented') }, {
    body: TagGroupsJsonModel.createTagGroupBody,
    response: { 200: TagGroupsJsonModel.createTagGroupResponse200 },
    detail: { tags: ['Tags'], summary: 'Creates a tag group', operationId: 'createTagGroup' },
  })
