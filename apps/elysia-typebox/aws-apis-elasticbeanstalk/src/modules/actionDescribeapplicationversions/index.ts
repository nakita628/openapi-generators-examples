import { Elysia, t } from 'elysia'
import { ActionDescribeapplicationversionsModel } from './model'

export const actionDescribeapplicationversions = new Elysia()
  .get('/#Action=DescribeApplicationVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeapplicationversionsModel.GET_DescribeApplicationVersionsQuery,
    headers: ActionDescribeapplicationversionsModel.GET_DescribeApplicationVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieve a list of application versions.',
      operationId: 'GET_DescribeApplicationVersions',
    },
  })
  .post('/#Action=DescribeApplicationVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeapplicationversionsModel.POST_DescribeApplicationVersionsQuery,
    headers: ActionDescribeapplicationversionsModel.POST_DescribeApplicationVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Retrieve a list of application versions.',
      operationId: 'POST_DescribeApplicationVersions',
    },
  })
