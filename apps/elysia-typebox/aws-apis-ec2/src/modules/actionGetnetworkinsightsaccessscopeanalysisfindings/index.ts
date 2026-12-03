import { Elysia, t } from 'elysia'
import { ActionGetnetworkinsightsaccessscopeanalysisfindingsModel } from './model'

export const actionGetnetworkinsightsaccessscopeanalysisfindings = new Elysia()
  .get('/#Action=GetNetworkInsightsAccessScopeAnalysisFindings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetnetworkinsightsaccessscopeanalysisfindingsModel.GET_GetNetworkInsightsAccessScopeAnalysisFindingsQuery,
    headers:
      ActionGetnetworkinsightsaccessscopeanalysisfindingsModel.GET_GetNetworkInsightsAccessScopeAnalysisFindingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets the findings for the specified Network Access Scope analysis.',
      operationId: 'GET_GetNetworkInsightsAccessScopeAnalysisFindings',
    },
  })
  .post('/#Action=GetNetworkInsightsAccessScopeAnalysisFindings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionGetnetworkinsightsaccessscopeanalysisfindingsModel.POST_GetNetworkInsightsAccessScopeAnalysisFindingsQuery,
    headers:
      ActionGetnetworkinsightsaccessscopeanalysisfindingsModel.POST_GetNetworkInsightsAccessScopeAnalysisFindingsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets the findings for the specified Network Access Scope analysis.',
      operationId: 'POST_GetNetworkInsightsAccessScopeAnalysisFindings',
    },
  })
