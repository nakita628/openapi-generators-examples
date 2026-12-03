import { Elysia, t } from 'elysia'
import { ActionDeletenetworkinsightsanalysisModel } from './model'

export const actionDeletenetworkinsightsanalysis = new Elysia()
  .get('/#Action=DeleteNetworkInsightsAnalysis', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkinsightsanalysisModel.GET_DeleteNetworkInsightsAnalysisQuery,
    headers: ActionDeletenetworkinsightsanalysisModel.GET_DeleteNetworkInsightsAnalysisHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified network insights analysis.',
      operationId: 'GET_DeleteNetworkInsightsAnalysis',
    },
  })
  .post('/#Action=DeleteNetworkInsightsAnalysis', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletenetworkinsightsanalysisModel.POST_DeleteNetworkInsightsAnalysisQuery,
    headers: ActionDeletenetworkinsightsanalysisModel.POST_DeleteNetworkInsightsAnalysisHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified network insights analysis.',
      operationId: 'POST_DeleteNetworkInsightsAnalysis',
    },
  })
