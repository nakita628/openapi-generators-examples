import { Elysia, t } from 'elysia'
import { ActionAbortenvironmentupdateModel } from './model'

export const actionAbortenvironmentupdate = new Elysia()
  .get('/#Action=AbortEnvironmentUpdate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAbortenvironmentupdateModel.GET_AbortEnvironmentUpdateQuery,
    headers: ActionAbortenvironmentupdateModel.GET_AbortEnvironmentUpdateHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Cancels in-progress environment configuration update or application version deployment.',
      operationId: 'GET_AbortEnvironmentUpdate',
    },
  })
  .post('/#Action=AbortEnvironmentUpdate', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAbortenvironmentupdateModel.POST_AbortEnvironmentUpdateQuery,
    headers: ActionAbortenvironmentupdateModel.POST_AbortEnvironmentUpdateHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Cancels in-progress environment configuration update or application version deployment.',
      operationId: 'POST_AbortEnvironmentUpdate',
    },
  })
