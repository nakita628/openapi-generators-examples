import { Elysia, t } from 'elysia'
import { FilterSchema, StringSchema, ValueStringListSchema } from '../../components/schemas'
import { ActionDescribeimportimagetasksModel } from './model'

export const actionDescribeimportimagetasks = new Elysia()
  .model({ Filter: FilterSchema, String: StringSchema, ValueStringList: ValueStringListSchema })
  .get('/#Action=DescribeImportImageTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeimportimagetasksModel.GET_DescribeImportImageTasksQuery,
    headers: ActionDescribeimportimagetasksModel.GET_DescribeImportImageTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Displays details about an import virtual machine or import snapshot tasks that are already created.',
      operationId: 'GET_DescribeImportImageTasks',
    },
  })
  .post('/#Action=DescribeImportImageTasks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeimportimagetasksModel.POST_DescribeImportImageTasksQuery,
    headers: ActionDescribeimportimagetasksModel.POST_DescribeImportImageTasksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Displays details about an import virtual machine or import snapshot tasks that are already created.',
      operationId: 'POST_DescribeImportImageTasks',
    },
  })
