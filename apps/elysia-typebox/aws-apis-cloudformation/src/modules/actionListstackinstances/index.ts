import { Elysia, t } from 'elysia'
import {
  StackInstanceFilterSchema,
  StackInstanceFilterNameSchema,
  StackInstanceFilterValuesSchema,
} from '../../components/schemas'
import { ActionListstackinstancesModel } from './model'

export const actionListstackinstances = new Elysia()
  .model({
    StackInstanceFilter: StackInstanceFilterSchema,
    StackInstanceFilterName: StackInstanceFilterNameSchema,
    StackInstanceFilterValues: StackInstanceFilterValuesSchema,
  })
  .get('/#Action=ListStackInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstackinstancesModel.GET_ListStackInstancesQuery,
    headers: ActionListstackinstancesModel.GET_ListStackInstancesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.',
      operationId: 'GET_ListStackInstances',
    },
  })
  .post('/#Action=ListStackInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListstackinstancesModel.POST_ListStackInstancesQuery,
    headers: ActionListstackinstancesModel.POST_ListStackInstancesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns summary information about stack instances that are associated with the specified stack set. You can filter for stack instances that are associated with a specific Amazon Web Services account name or Region, or that have a specific status.',
      operationId: 'POST_ListStackInstances',
    },
  })
