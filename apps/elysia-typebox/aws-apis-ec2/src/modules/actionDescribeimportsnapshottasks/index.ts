import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeimportsnapshottasksModel } from './model'

export const actionDescribeimportsnapshottasks = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeImportSnapshotTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeimportsnapshottasksModel.GET_DescribeImportSnapshotTasksQuery,
    headers: ActionDescribeimportsnapshottasksModel.GET_DescribeImportSnapshotTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes your import snapshot tasks.',
      operationId: 'GET_DescribeImportSnapshotTasks',
    },
  })
  .post('/#Action=DescribeImportSnapshotTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeimportsnapshottasksModel.POST_DescribeImportSnapshotTasksQuery,
    headers: ActionDescribeimportsnapshottasksModel.POST_DescribeImportSnapshotTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes your import snapshot tasks.',
      operationId: 'POST_DescribeImportSnapshotTasks',
    },
  })
