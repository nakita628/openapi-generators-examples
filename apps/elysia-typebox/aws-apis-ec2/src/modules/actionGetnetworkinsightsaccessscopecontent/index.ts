import { Elysia, t } from 'elysia'
import { ActionGetnetworkinsightsaccessscopecontentModel } from './model'

export const actionGetnetworkinsightsaccessscopecontent = new Elysia()
  .get('/#Action=GetNetworkInsightsAccessScopeContent', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetnetworkinsightsaccessscopecontentModel.GET_GetNetworkInsightsAccessScopeContentQuery,
    headers:
      ActionGetnetworkinsightsaccessscopecontentModel.GET_GetNetworkInsightsAccessScopeContentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets the content for the specified Network Access Scope.',
      operationId: 'GET_GetNetworkInsightsAccessScopeContent',
    },
  })
  .post('/#Action=GetNetworkInsightsAccessScopeContent', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetnetworkinsightsaccessscopecontentModel.POST_GetNetworkInsightsAccessScopeContentQuery,
    headers:
      ActionGetnetworkinsightsaccessscopecontentModel.POST_GetNetworkInsightsAccessScopeContentHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets the content for the specified Network Access Scope.',
      operationId: 'POST_GetNetworkInsightsAccessScopeContent',
    },
  })
