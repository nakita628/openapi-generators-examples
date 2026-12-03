import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribeeventsModel } from './model'

export const actionDescribeevents = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeEvents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventsModel.GET_DescribeEventsQuery,
    headers: ActionDescribeeventsModel.GET_DescribeEventsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns events related to instances, security groups, snapshots, and DB parameter groups for the past 14 days. You can obtain events specific to a particular DB instance, security group, snapshot, or parameter group by providing the name as a parameter. By default, the events of the past hour are returned.',
      operationId: 'GET_DescribeEvents',
    },
  })
  .post('/#Action=DescribeEvents', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeeventsModel.POST_DescribeEventsQuery,
    headers: ActionDescribeeventsModel.POST_DescribeEventsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns events related to instances, security groups, snapshots, and DB parameter groups for the past 14 days. You can obtain events specific to a particular DB instance, security group, snapshot, or parameter group by providing the name as a parameter. By default, the events of the past hour are returned.',
      operationId: 'POST_DescribeEvents',
    },
  })
