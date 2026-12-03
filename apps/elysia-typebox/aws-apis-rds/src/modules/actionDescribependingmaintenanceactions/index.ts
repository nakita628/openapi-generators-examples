import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribependingmaintenanceactionsModel } from './model'

export const actionDescribependingmaintenanceactions = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribePendingMaintenanceActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribependingmaintenanceactionsModel.GET_DescribePendingMaintenanceActionsQuery,
    headers:
      ActionDescribependingmaintenanceactionsModel.GET_DescribePendingMaintenanceActionsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of resources (for example, DB instances) that have at least one pending maintenance action.',
      operationId: 'GET_DescribePendingMaintenanceActions',
    },
  })
  .post('/#Action=DescribePendingMaintenanceActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribependingmaintenanceactionsModel.POST_DescribePendingMaintenanceActionsQuery,
    headers:
      ActionDescribependingmaintenanceactionsModel.POST_DescribePendingMaintenanceActionsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of resources (for example, DB instances) that have at least one pending maintenance action.',
      operationId: 'POST_DescribePendingMaintenanceActions',
    },
  })
