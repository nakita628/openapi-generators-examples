import { Elysia, t } from 'elysia'
import { ActionDeletenetworkinsightsaccessscopeModel } from './model'

export const actionDeletenetworkinsightsaccessscope = new Elysia()
  .get('/#Action=DeleteNetworkInsightsAccessScope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkinsightsaccessscopeModel.GET_DeleteNetworkInsightsAccessScopeQuery,
    headers:
      ActionDeletenetworkinsightsaccessscopeModel.GET_DeleteNetworkInsightsAccessScopeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Network Access Scope.',
      operationId: 'GET_DeleteNetworkInsightsAccessScope',
    },
  })
  .post('/#Action=DeleteNetworkInsightsAccessScope', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkinsightsaccessscopeModel.POST_DeleteNetworkInsightsAccessScopeQuery,
    headers:
      ActionDeletenetworkinsightsaccessscopeModel.POST_DeleteNetworkInsightsAccessScopeHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Network Access Scope.',
      operationId: 'POST_DeleteNetworkInsightsAccessScope',
    },
  })
