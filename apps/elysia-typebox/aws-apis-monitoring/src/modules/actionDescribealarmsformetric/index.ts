import { Elysia, t } from 'elysia'
import {
  DimensionSchema,
  DimensionNameSchema,
  DimensionValueSchema,
} from '../../components/schemas'
import { ActionDescribealarmsformetricModel } from './model'

export const actionDescribealarmsformetric = new Elysia()
  .model({
    Dimension: DimensionSchema,
    DimensionName: DimensionNameSchema,
    DimensionValue: DimensionValueSchema,
  })
  .get('/#Action=DescribeAlarmsForMetric', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribealarmsformetricModel.GET_DescribeAlarmsForMetricQuery,
    headers: ActionDescribealarmsformetricModel.GET_DescribeAlarmsForMetricHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit.</p> <p>This operation retrieves only standard alarms that are based on the specified metric. It does not return alarms based on math expressions that use the specified metric, or composite alarms that use the specified metric.</p>',
      operationId: 'GET_DescribeAlarmsForMetric',
    },
  })
  .post('/#Action=DescribeAlarmsForMetric', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribealarmsformetricModel.POST_DescribeAlarmsForMetricQuery,
    headers: ActionDescribealarmsformetricModel.POST_DescribeAlarmsForMetricHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Retrieves the alarms for the specified metric. To filter the results, specify a statistic, period, or unit.</p> <p>This operation retrieves only standard alarms that are based on the specified metric. It does not return alarms based on math expressions that use the specified metric, or composite alarms that use the specified metric.</p>',
      operationId: 'POST_DescribeAlarmsForMetric',
    },
  })
