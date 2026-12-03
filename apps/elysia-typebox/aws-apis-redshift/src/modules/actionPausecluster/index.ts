import { Elysia, t } from 'elysia'
import { ActionPauseclusterModel } from './model'

export const actionPausecluster = new Elysia()
  .get('/#Action=PauseCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPauseclusterModel.GET_PauseClusterQuery,
    headers: ActionPauseclusterModel.GET_PauseClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: { tags: [], description: 'Pauses a cluster.', operationId: 'GET_PauseCluster' },
  })
  .post('/#Action=PauseCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPauseclusterModel.POST_PauseClusterQuery,
    headers: ActionPauseclusterModel.POST_PauseClusterHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: { tags: [], description: 'Pauses a cluster.', operationId: 'POST_PauseCluster' },
  })
