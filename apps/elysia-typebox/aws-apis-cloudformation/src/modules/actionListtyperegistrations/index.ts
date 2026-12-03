import { Elysia, t } from 'elysia'
import { ActionListtyperegistrationsModel } from './model'

export const actionListtyperegistrations = new Elysia()
  .get('/#Action=ListTypeRegistrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtyperegistrationsModel.GET_ListTypeRegistrationsQuery,
    headers: ActionListtyperegistrationsModel.GET_ListTypeRegistrationsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of registration tokens for the specified extension(s).',
      operationId: 'GET_ListTypeRegistrations',
    },
  })
  .post('/#Action=ListTypeRegistrations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtyperegistrationsModel.POST_ListTypeRegistrationsQuery,
    headers: ActionListtyperegistrationsModel.POST_ListTypeRegistrationsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns a list of registration tokens for the specified extension(s).',
      operationId: 'POST_ListTypeRegistrations',
    },
  })
