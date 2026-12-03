import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribereserveddbinstancesModel } from './model'

export const actionDescribereserveddbinstances = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeReservedDBInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereserveddbinstancesModel.GET_DescribeReservedDBInstancesQuery,
    headers: ActionDescribereserveddbinstancesModel.GET_DescribeReservedDBInstancesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about reserved DB instances for this account, or about a specified reserved DB instance.',
      operationId: 'GET_DescribeReservedDBInstances',
    },
  })
  .post('/#Action=DescribeReservedDBInstances', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribereserveddbinstancesModel.POST_DescribeReservedDBInstancesQuery,
    headers: ActionDescribereserveddbinstancesModel.POST_DescribeReservedDBInstancesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about reserved DB instances for this account, or about a specified reserved DB instance.',
      operationId: 'POST_DescribeReservedDBInstances',
    },
  })
