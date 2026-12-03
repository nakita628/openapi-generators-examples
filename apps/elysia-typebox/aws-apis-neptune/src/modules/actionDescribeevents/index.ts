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
        'Returns events related to DB instances, DB security groups, DB snapshots, and DB parameter groups for the past 14 days. Events specific to a particular DB instance, DB security group, database snapshot, or DB parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned.',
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
        'Returns events related to DB instances, DB security groups, DB snapshots, and DB parameter groups for the past 14 days. Events specific to a particular DB instance, DB security group, database snapshot, or DB parameter group can be obtained by providing the name as a parameter. By default, the past hour of events are returned.',
      operationId: 'POST_DescribeEvents',
    },
  })
