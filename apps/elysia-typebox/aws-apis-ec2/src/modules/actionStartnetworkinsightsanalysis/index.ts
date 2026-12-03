import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionStartnetworkinsightsanalysisModel } from './model'

export const actionStartnetworkinsightsanalysis = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=StartNetworkInsightsAnalysis', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStartnetworkinsightsanalysisModel.GET_StartNetworkInsightsAnalysisQuery,
    headers: ActionStartnetworkinsightsanalysisModel.GET_StartNetworkInsightsAnalysisHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path.',
      operationId: 'GET_StartNetworkInsightsAnalysis',
    },
  })
  .post('/#Action=StartNetworkInsightsAnalysis', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionStartnetworkinsightsanalysisModel.POST_StartNetworkInsightsAnalysisQuery,
    headers: ActionStartnetworkinsightsanalysisModel.POST_StartNetworkInsightsAnalysisHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Starts analyzing the specified path. If the path is reachable, the operation returns the shortest feasible path.',
      operationId: 'POST_StartNetworkInsightsAnalysis',
    },
  })
