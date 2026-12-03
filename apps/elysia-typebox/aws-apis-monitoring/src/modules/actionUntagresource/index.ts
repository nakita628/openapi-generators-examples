import { Elysia, t } from 'elysia'
import { ActionUntagresourceModel } from './model'

export const actionUntagresource = new Elysia()
  .get('/#Action=UntagResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagresourceModel.GET_UntagResourceQuery,
    headers: ActionUntagresourceModel.GET_UntagResourceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Removes one or more tags from the specified resource.',
      operationId: 'GET_UntagResource',
    },
  })
  .post('/#Action=UntagResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUntagresourceModel.POST_UntagResourceQuery,
    headers: ActionUntagresourceModel.POST_UntagResourceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description: 'Removes one or more tags from the specified resource.',
      operationId: 'POST_UntagResource',
    },
  })
