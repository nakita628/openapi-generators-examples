import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribeexporttasksModel } from './model'

export const actionDescribeexporttasks = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeExportTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeexporttasksModel.GET_DescribeExportTasksQuery,
    headers: ActionDescribeexporttasksModel.GET_DescribeExportTasksHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination.',
      operationId: 'GET_DescribeExportTasks',
    },
  })
  .post('/#Action=DescribeExportTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeexporttasksModel.POST_DescribeExportTasksQuery,
    headers: ActionDescribeexporttasksModel.POST_DescribeExportTasksHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns information about a snapshot or cluster export to Amazon S3. This API operation supports pagination.',
      operationId: 'POST_DescribeExportTasks',
    },
  })
