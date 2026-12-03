import { Elysia, t } from 'elysia'
import { ActionDescribeloggingstatusModel } from './model'

export const actionDescribeloggingstatus = new Elysia()
  .get('/#Action=DescribeLoggingStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloggingstatusModel.GET_DescribeLoggingStatusQuery,
    headers: ActionDescribeloggingstatusModel.GET_DescribeLoggingStatusHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
      operationId: 'GET_DescribeLoggingStatus',
    },
  })
  .post('/#Action=DescribeLoggingStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeloggingstatusModel.POST_DescribeLoggingStatusQuery,
    headers: ActionDescribeloggingstatusModel.POST_DescribeLoggingStatusHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes whether information, such as queries and connection attempts, is being logged for the specified Amazon Redshift cluster.',
      operationId: 'POST_DescribeLoggingStatus',
    },
  })
