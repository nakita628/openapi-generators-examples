import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatetagsModel } from './model'

export const actionCreatetags = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetagsModel.GET_CreateTagsQuery,
    headers: ActionCreatetagsModel.GET_CreateTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds tags to a cluster.</p> <p>A resource can have up to 50 tags. If you try to create more than 50 tags for a resource, you will receive an error and the attempt will fail.</p> <p>If you specify a key that already exists for the resource, the value for that key will be updated with the new value.</p>',
      operationId: 'GET_CreateTags',
    },
  })
  .post('/#Action=CreateTags', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatetagsModel.POST_CreateTagsQuery,
    headers: ActionCreatetagsModel.POST_CreateTagsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Adds tags to a cluster.</p> <p>A resource can have up to 50 tags. If you try to create more than 50 tags for a resource, you will receive an error and the attempt will fail.</p> <p>If you specify a key that already exists for the resource, the value for that key will be updated with the new value.</p>',
      operationId: 'POST_CreateTags',
    },
  })
