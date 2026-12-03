import { Elysia, t } from 'elysia'
import { ActionDeletedbclusterendpointModel } from './model'

export const actionDeletedbclusterendpoint = new Elysia()
  .get('/#Action=DeleteDBClusterEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclusterendpointModel.GET_DeleteDBClusterEndpointQuery,
    headers: ActionDeletedbclusterendpointModel.GET_DeleteDBClusterEndpointHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster.',
      operationId: 'GET_DeleteDBClusterEndpoint',
    },
  })
  .post('/#Action=DeleteDBClusterEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclusterendpointModel.POST_DeleteDBClusterEndpointQuery,
    headers: ActionDeletedbclusterendpointModel.POST_DeleteDBClusterEndpointHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes a custom endpoint and removes it from an Amazon Neptune DB cluster.',
      operationId: 'POST_DeleteDBClusterEndpoint',
    },
  })
