import { Elysia, t } from 'elysia'
import { ActionDeletestacksetModel } from './model'

export const actionDeletestackset = new Elysia()
  .get('/#Action=DeleteStackSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletestacksetModel.GET_DeleteStackSetQuery,
    headers: ActionDeletestacksetModel.GET_DeleteStackSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
      operationId: 'GET_DeleteStackSet',
    },
  })
  .post('/#Action=DeleteStackSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletestacksetModel.POST_DeleteStackSetQuery,
    headers: ActionDeletestacksetModel.POST_DeleteStackSetHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Deletes a stack set. Before you can delete a stack set, all its member stack instances must be deleted. For more information about how to complete this, see <a>DeleteStackInstances</a>.',
      operationId: 'POST_DeleteStackSet',
    },
  })
