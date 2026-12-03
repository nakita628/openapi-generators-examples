import { Elysia, t } from 'elysia'
import {
  DataQuerySchema,
  MetricTypeSchema,
  PeriodTypeSchema,
  StatisticTypeSchema,
  StringSchema,
} from '../../components/schemas'
import { ActionGetawsnetworkperformancedataModel } from './model'

export const actionGetawsnetworkperformancedata = new Elysia()
  .model({
    DataQuery: DataQuerySchema,
    MetricType: MetricTypeSchema,
    PeriodType: PeriodTypeSchema,
    StatisticType: StatisticTypeSchema,
    String: StringSchema,
  })
  .get('/#Action=GetAwsNetworkPerformanceData', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetawsnetworkperformancedataModel.GET_GetAwsNetworkPerformanceDataQuery,
    headers: ActionGetawsnetworkperformancedataModel.GET_GetAwsNetworkPerformanceDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets network performance data.',
      operationId: 'GET_GetAwsNetworkPerformanceData',
    },
  })
  .post('/#Action=GetAwsNetworkPerformanceData', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionGetawsnetworkperformancedataModel.POST_GetAwsNetworkPerformanceDataQuery,
    headers: ActionGetawsnetworkperformancedataModel.POST_GetAwsNetworkPerformanceDataHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Gets network performance data.',
      operationId: 'POST_GetAwsNetworkPerformanceData',
    },
  })
