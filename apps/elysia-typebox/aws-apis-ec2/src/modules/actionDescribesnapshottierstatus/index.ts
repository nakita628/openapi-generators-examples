import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribesnapshottierstatusModel } from './model'

export const actionDescribesnapshottierstatus = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeSnapshotTierStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesnapshottierstatusModel.GET_DescribeSnapshotTierStatusQuery,
    headers: ActionDescribesnapshottierstatusModel.GET_DescribeSnapshotTierStatusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the storage tier status of one or more Amazon EBS snapshots.',
      operationId: 'GET_DescribeSnapshotTierStatus',
    },
  })
  .post('/#Action=DescribeSnapshotTierStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesnapshottierstatusModel.POST_DescribeSnapshotTierStatusQuery,
    headers: ActionDescribesnapshottierstatusModel.POST_DescribeSnapshotTierStatusHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the storage tier status of one or more Amazon EBS snapshots.',
      operationId: 'POST_DescribeSnapshotTierStatus',
    },
  })
