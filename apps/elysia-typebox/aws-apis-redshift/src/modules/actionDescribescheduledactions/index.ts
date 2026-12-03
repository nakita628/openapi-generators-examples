import { Elysia, t } from 'elysia'
import {
  ScheduledActionFilterSchema,
  ScheduledActionFilterNameSchema,
  StringSchema,
  ValueStringListSchema,
} from '../../components/schemas'
import { ActionDescribescheduledactionsModel } from './model'

export const actionDescribescheduledactions = new Elysia()
  .model({
    ScheduledActionFilter: ScheduledActionFilterSchema,
    ScheduledActionFilterName: ScheduledActionFilterNameSchema,
    String: StringSchema,
    ValueStringList: ValueStringListSchema,
  })
  .get('/#Action=DescribeScheduledActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribescheduledactionsModel.GET_DescribeScheduledActionsQuery,
    headers: ActionDescribescheduledactionsModel.GET_DescribeScheduledActionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Describes properties of scheduled actions. ',
      operationId: 'GET_DescribeScheduledActions',
    },
  })
  .post('/#Action=DescribeScheduledActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribescheduledactionsModel.POST_DescribeScheduledActionsQuery,
    headers: ActionDescribescheduledactionsModel.POST_DescribeScheduledActionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Describes properties of scheduled actions. ',
      operationId: 'POST_DescribeScheduledActions',
    },
  })
