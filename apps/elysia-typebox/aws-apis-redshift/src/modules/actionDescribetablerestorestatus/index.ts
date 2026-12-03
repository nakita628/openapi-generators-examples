import { Elysia, t } from 'elysia'
import { ActionDescribetablerestorestatusModel } from './model'

export const actionDescribetablerestorestatus = new Elysia()
  .get('/#Action=DescribeTableRestoreStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetablerestorestatusModel.GET_DescribeTableRestoreStatusQuery,
    headers: ActionDescribetablerestorestatusModel.GET_DescribeTableRestoreStatusHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Lists the status of one or more table restore requests made using the <a>RestoreTableFromClusterSnapshot</a> API action. If you don't specify a value for the <code>TableRestoreRequestId</code> parameter, then <code>DescribeTableRestoreStatus</code> returns the status of all table restore requests ordered by the date and time of the request in ascending order. Otherwise <code>DescribeTableRestoreStatus</code> returns the status of the table specified by <code>TableRestoreRequestId</code>.",
      operationId: 'GET_DescribeTableRestoreStatus',
    },
  })
  .post('/#Action=DescribeTableRestoreStatus', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribetablerestorestatusModel.POST_DescribeTableRestoreStatusQuery,
    headers: ActionDescribetablerestorestatusModel.POST_DescribeTableRestoreStatusHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "Lists the status of one or more table restore requests made using the <a>RestoreTableFromClusterSnapshot</a> API action. If you don't specify a value for the <code>TableRestoreRequestId</code> parameter, then <code>DescribeTableRestoreStatus</code> returns the status of all table restore requests ordered by the date and time of the request in ascending order. Otherwise <code>DescribeTableRestoreStatus</code> returns the status of the table specified by <code>TableRestoreRequestId</code>.",
      operationId: 'POST_DescribeTableRestoreStatus',
    },
  })
