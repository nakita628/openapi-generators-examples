import { Elysia, t } from 'elysia'
import { ActionDescribedatasharesModel } from './model'

export const actionDescribedatashares = new Elysia()
  .get('/#Action=DescribeDataShares', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedatasharesModel.GET_DescribeDataSharesQuery,
    headers: ActionDescribedatasharesModel.GET_DescribeDataSharesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Shows the status of any inbound or outbound datashares available in the specified account.',
      operationId: 'GET_DescribeDataShares',
    },
  })
  .post('/#Action=DescribeDataShares', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedatasharesModel.POST_DescribeDataSharesQuery,
    headers: ActionDescribedatasharesModel.POST_DescribeDataSharesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Shows the status of any inbound or outbound datashares available in the specified account.',
      operationId: 'POST_DescribeDataShares',
    },
  })
