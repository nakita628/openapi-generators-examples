import { Elysia } from 'elysia'
import { TagResponseSchema } from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({ TagResponse: TagResponseSchema })
  .get('/tags', () => { throw new Error('Not implemented') }, {
    response: { 200: TagsModel.getTagsResponse200 },
    detail: {
      tags: ['Tag'],
      summary: 'List Tags',
      description: 'Get list of all tags',
      operationId: 'getTags',
    },
  })
