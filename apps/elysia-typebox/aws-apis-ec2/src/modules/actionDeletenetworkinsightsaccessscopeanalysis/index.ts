import { Elysia, t } from 'elysia'
import { ActionDeletenetworkinsightsaccessscopeanalysisModel } from './model'

export const actionDeletenetworkinsightsaccessscopeanalysis = new Elysia()
  .get('/#Action=DeleteNetworkInsightsAccessScopeAnalysis', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletenetworkinsightsaccessscopeanalysisModel.GET_DeleteNetworkInsightsAccessScopeAnalysisQuery,
    headers:
      ActionDeletenetworkinsightsaccessscopeanalysisModel.GET_DeleteNetworkInsightsAccessScopeAnalysisHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Network Access Scope analysis.',
      operationId: 'GET_DeleteNetworkInsightsAccessScopeAnalysis',
    },
  })
  .post('/#Action=DeleteNetworkInsightsAccessScopeAnalysis', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDeletenetworkinsightsaccessscopeanalysisModel.POST_DeleteNetworkInsightsAccessScopeAnalysisQuery,
    headers:
      ActionDeletenetworkinsightsaccessscopeanalysisModel.POST_DeleteNetworkInsightsAccessScopeAnalysisHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified Network Access Scope analysis.',
      operationId: 'POST_DeleteNetworkInsightsAccessScopeAnalysis',
    },
  })
