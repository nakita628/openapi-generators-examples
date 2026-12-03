import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeexportimagetasksModel } from './model'

export const actionDescribeexportimagetasks = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeExportImageTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeexportimagetasksModel.GET_DescribeExportImageTasksQuery,
    headers: ActionDescribeexportimagetasksModel.GET_DescribeExportImageTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified export image tasks or all of your export image tasks.',
      operationId: 'GET_DescribeExportImageTasks',
    },
  })
  .post('/#Action=DescribeExportImageTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeexportimagetasksModel.POST_DescribeExportImageTasksQuery,
    headers: ActionDescribeexportimagetasksModel.POST_DescribeExportImageTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Describes the specified export image tasks or all of your export image tasks.',
      operationId: 'POST_DescribeExportImageTasks',
    },
  })
