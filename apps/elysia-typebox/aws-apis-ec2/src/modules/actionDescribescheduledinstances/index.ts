import { Elysia, t } from 'elysia'
import {
  DateTimeSchema,
  FilterSchema,
  StringSchema,
  ValueStringListSchema,
} from '../../components/schemas'
import { ActionDescribescheduledinstancesModel } from './model'

export const actionDescribescheduledinstances = new Elysia()
  .model({
    DateTime: DateTimeSchema,
    Filter: FilterSchema,
    String: StringSchema,
    ValueStringList: ValueStringListSchema,
  })
  .get('/#Action=DescribeScheduledInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribescheduledinstancesModel.GET_DescribeScheduledInstancesQuery,
    headers: ActionDescribescheduledinstancesModel.GET_DescribeScheduledInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified Scheduled Instances or all your Scheduled Instances.',
      operationId: 'GET_DescribeScheduledInstances',
    },
  })
  .post('/#Action=DescribeScheduledInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribescheduledinstancesModel.POST_DescribeScheduledInstancesQuery,
    headers: ActionDescribescheduledinstancesModel.POST_DescribeScheduledInstancesHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified Scheduled Instances or all your Scheduled Instances.',
      operationId: 'POST_DescribeScheduledInstances',
    },
  })
