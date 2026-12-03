import { Elysia, t } from 'elysia'
import { ActionTerminateenvironmentModel } from './model'

export const actionTerminateenvironment = new Elysia()
  .get('/#Action=TerminateEnvironment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionTerminateenvironmentModel.GET_TerminateEnvironmentQuery,
    headers: ActionTerminateenvironmentModel.GET_TerminateEnvironmentHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Terminates the specified environment.',
      operationId: 'GET_TerminateEnvironment',
    },
  })
  .post('/#Action=TerminateEnvironment', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionTerminateenvironmentModel.POST_TerminateEnvironmentQuery,
    headers: ActionTerminateenvironmentModel.POST_TerminateEnvironmentHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Terminates the specified environment.',
      operationId: 'POST_TerminateEnvironment',
    },
  })
