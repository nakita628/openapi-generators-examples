import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribereserveddbinstancesofferingsModel } from './model'

export const actionDescribereserveddbinstancesofferings = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeReservedDBInstancesOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribereserveddbinstancesofferingsModel.GET_DescribeReservedDBInstancesOfferingsQuery,
    headers:
      ActionDescribereserveddbinstancesofferingsModel.GET_DescribeReservedDBInstancesOfferingsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Lists available reserved DB instance offerings.',
      operationId: 'GET_DescribeReservedDBInstancesOfferings',
    },
  })
  .post('/#Action=DescribeReservedDBInstancesOfferings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribereserveddbinstancesofferingsModel.POST_DescribeReservedDBInstancesOfferingsQuery,
    headers:
      ActionDescribereserveddbinstancesofferingsModel.POST_DescribeReservedDBInstancesOfferingsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Lists available reserved DB instance offerings.',
      operationId: 'POST_DescribeReservedDBInstancesOfferings',
    },
  })
