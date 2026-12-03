import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeexporttasksModel } from './model'

export const actionDescribeexporttasks = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeExportTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeexporttasksModel.GET_DescribeExportTasksQuery,
    headers: ActionDescribeexporttasksModel.GET_DescribeExportTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified export instance tasks or all of your export instance tasks.',
      operationId: 'GET_DescribeExportTasks',
    },
  })
  .post('/#Action=DescribeExportTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeexporttasksModel.POST_DescribeExportTasksQuery,
    headers: ActionDescribeexporttasksModel.POST_DescribeExportTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified export instance tasks or all of your export instance tasks.',
      operationId: 'POST_DescribeExportTasks',
    },
  })
