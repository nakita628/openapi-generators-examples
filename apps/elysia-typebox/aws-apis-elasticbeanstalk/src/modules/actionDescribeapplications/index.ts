import { Elysia, t } from 'elysia'
import { ActionDescribeapplicationsModel } from './model'

export const actionDescribeapplications = new Elysia()
  .get('/#Action=DescribeApplications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeapplicationsModel.GET_DescribeApplicationsQuery,
    headers: ActionDescribeapplicationsModel.GET_DescribeApplicationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the descriptions of existing applications.',
      operationId: 'GET_DescribeApplications',
    },
  })
  .post('/#Action=DescribeApplications', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeapplicationsModel.POST_DescribeApplicationsQuery,
    headers: ActionDescribeapplicationsModel.POST_DescribeApplicationsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the descriptions of existing applications.',
      operationId: 'POST_DescribeApplications',
    },
  })
