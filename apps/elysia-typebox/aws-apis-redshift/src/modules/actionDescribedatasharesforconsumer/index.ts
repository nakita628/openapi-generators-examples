import { Elysia, t } from 'elysia'
import { ActionDescribedatasharesforconsumerModel } from './model'

export const actionDescribedatasharesforconsumer = new Elysia()
  .get('/#Action=DescribeDataSharesForConsumer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedatasharesforconsumerModel.GET_DescribeDataSharesForConsumerQuery,
    headers: ActionDescribedatasharesforconsumerModel.GET_DescribeDataSharesForConsumerHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of datashares where the account identifier being called is a consumer account identifier.',
      operationId: 'GET_DescribeDataSharesForConsumer',
    },
  })
  .post('/#Action=DescribeDataSharesForConsumer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedatasharesforconsumerModel.POST_DescribeDataSharesForConsumerQuery,
    headers: ActionDescribedatasharesforconsumerModel.POST_DescribeDataSharesForConsumerHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of datashares where the account identifier being called is a consumer account identifier.',
      operationId: 'POST_DescribeDataSharesForConsumer',
    },
  })
