import { Elysia, t } from 'elysia'
import { ActionListtypeversionsModel } from './model'

export const actionListtypeversions = new Elysia()
  .get('/#Action=ListTypeVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtypeversionsModel.GET_ListTypeVersionsQuery,
    headers: ActionListtypeversionsModel.GET_ListTypeVersionsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns summary information about the versions of an extension.',
      operationId: 'GET_ListTypeVersions',
    },
  })
  .post('/#Action=ListTypeVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListtypeversionsModel.POST_ListTypeVersionsQuery,
    headers: ActionListtypeversionsModel.POST_ListTypeVersionsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns summary information about the versions of an extension.',
      operationId: 'POST_ListTypeVersions',
    },
  })
