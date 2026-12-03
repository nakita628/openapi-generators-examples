import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionListtagsforresourceModel } from './model'

export const actionListtagsforresource = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=ListTagsForResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtagsforresourceModel.GET_ListTagsForResourceQuery,
    headers: ActionListtagsforresourceModel.GET_ListTagsForResourceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Lists all tags on an Amazon DocumentDB resource.',
      operationId: 'GET_ListTagsForResource',
    },
  })
  .post('/#Action=ListTagsForResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtagsforresourceModel.POST_ListTagsForResourceQuery,
    headers: ActionListtagsforresourceModel.POST_ListTagsForResourceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Lists all tags on an Amazon DocumentDB resource.',
      operationId: 'POST_ListTagsForResource',
    },
  })
