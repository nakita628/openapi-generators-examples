import { Elysia } from 'elysia'
import { TagsJsonModel } from './model'

export const tagsJson = new Elysia().get('/tags.json', () => { throw new Error('Not implemented') }, {
  response: { 200: TagsJsonModel.listTagsResponse200 },
  detail: { tags: ['Tags'], summary: 'Get a list of tags', operationId: 'listTags' },
})
