import { Elysia } from 'elysia'
import { TagSchema, TagSingleSchema } from '../../components/schemas'
import { TagsModel } from './model'

export const tags = new Elysia()
  .model({ Tag: TagSchema, TagSingle: TagSingleSchema })
  .get('/tags', ({ query }) => { throw new Error('Not implemented') }, {
    query: TagsModel.tags_listQuery,
    response: { 200: TagsModel.tags_listResponse200 },
    detail: { tags: ['tags'], summary: 'Get a list of tags.', operationId: 'tags_list' },
  })
  .get('/tags/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: TagsModel.tags_readParams,
    response: { 200: 'TagSingle' },
    detail: { tags: ['tags'], summary: 'Get details of the tag.', operationId: 'tags_read' },
  })
