import { Elysia, t } from 'elysia'
import { ActionRestartappserverModel } from './model'

export const actionRestartappserver = new Elysia()
  .get('/#Action=RestartAppServer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestartappserverModel.GET_RestartAppServerQuery,
    headers: ActionRestartappserverModel.GET_RestartAppServerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Causes the environment to restart the application container server running on each Amazon EC2 instance.',
      operationId: 'GET_RestartAppServer',
    },
  })
  .post('/#Action=RestartAppServer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestartappserverModel.POST_RestartAppServerQuery,
    headers: ActionRestartappserverModel.POST_RestartAppServerHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Causes the environment to restart the application container server running on each Amazon EC2 instance.',
      operationId: 'POST_RestartAppServer',
    },
  })
