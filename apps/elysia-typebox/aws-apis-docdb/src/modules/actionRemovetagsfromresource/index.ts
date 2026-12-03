import { Elysia, t } from 'elysia'
import { ActionRemovetagsfromresourceModel } from './model'

export const actionRemovetagsfromresource = new Elysia()
  .get('/#Action=RemoveTagsFromResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovetagsfromresourceModel.GET_RemoveTagsFromResourceQuery,
    headers: ActionRemovetagsfromresourceModel.GET_RemoveTagsFromResourceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Removes metadata tags from an Amazon DocumentDB resource.',
      operationId: 'GET_RemoveTagsFromResource',
    },
  })
  .post('/#Action=RemoveTagsFromResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRemovetagsfromresourceModel.POST_RemoveTagsFromResourceQuery,
    headers: ActionRemovetagsfromresourceModel.POST_RemoveTagsFromResourceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Removes metadata tags from an Amazon DocumentDB resource.',
      operationId: 'POST_RemoveTagsFromResource',
    },
  })
