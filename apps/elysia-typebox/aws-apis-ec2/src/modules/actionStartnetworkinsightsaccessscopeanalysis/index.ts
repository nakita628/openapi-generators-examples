import { Elysia, t } from 'elysia'
import {
  ResourceTypeSchema,
  StringSchema,
  TagSchema,
  TagListSchema,
  TagSpecificationSchema,
} from '../../components/schemas'
import { ActionStartnetworkinsightsaccessscopeanalysisModel } from './model'

export const actionStartnetworkinsightsaccessscopeanalysis = new Elysia()
  .model({
    ResourceType: ResourceTypeSchema,
    String: StringSchema,
    Tag: TagSchema,
    TagList: TagListSchema,
    TagSpecification: TagSpecificationSchema,
  })
  .get('/#Action=StartNetworkInsightsAccessScopeAnalysis', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionStartnetworkinsightsaccessscopeanalysisModel.GET_StartNetworkInsightsAccessScopeAnalysisQuery,
    headers:
      ActionStartnetworkinsightsaccessscopeanalysisModel.GET_StartNetworkInsightsAccessScopeAnalysisHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Starts analyzing the specified Network Access Scope.',
      operationId: 'GET_StartNetworkInsightsAccessScopeAnalysis',
    },
  })
  .post('/#Action=StartNetworkInsightsAccessScopeAnalysis', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionStartnetworkinsightsaccessscopeanalysisModel.POST_StartNetworkInsightsAccessScopeAnalysisQuery,
    headers:
      ActionStartnetworkinsightsaccessscopeanalysisModel.POST_StartNetworkInsightsAccessScopeAnalysisHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Starts analyzing the specified Network Access Scope.',
      operationId: 'POST_StartNetworkInsightsAccessScopeAnalysis',
    },
  })
