import { Elysia, t } from 'elysia'
import { ActionListstackresourcesModel } from './model'

export const actionListstackresources = new Elysia()
  .get('/#Action=ListStackResources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstackresourcesModel.GET_ListStackResourcesQuery,
    headers: ActionListstackresourcesModel.GET_ListStackResourcesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns descriptions of all resources of the specified stack.</p> <p>For deleted stacks, ListStackResources returns resource information for up to 90 days after the stack has been deleted.</p>',
      operationId: 'GET_ListStackResources',
    },
  })
  .post('/#Action=ListStackResources', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstackresourcesModel.POST_ListStackResourcesQuery,
    headers: ActionListstackresourcesModel.POST_ListStackResourcesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns descriptions of all resources of the specified stack.</p> <p>For deleted stacks, ListStackResources returns resource information for up to 90 days after the stack has been deleted.</p>',
      operationId: 'POST_ListStackResources',
    },
  })
