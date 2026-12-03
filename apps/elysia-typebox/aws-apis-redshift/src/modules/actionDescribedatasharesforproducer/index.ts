import { Elysia, t } from 'elysia'
import { ActionDescribedatasharesforproducerModel } from './model'

export const actionDescribedatasharesforproducer = new Elysia()
  .get('/#Action=DescribeDataSharesForProducer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedatasharesforproducerModel.GET_DescribeDataSharesForProducerQuery,
    headers: ActionDescribedatasharesforproducerModel.GET_DescribeDataSharesForProducerHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of datashares when the account identifier being called is a producer account identifier.',
      operationId: 'GET_DescribeDataSharesForProducer',
    },
  })
  .post('/#Action=DescribeDataSharesForProducer', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedatasharesforproducerModel.POST_DescribeDataSharesForProducerQuery,
    headers: ActionDescribedatasharesforproducerModel.POST_DescribeDataSharesForProducerHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns a list of datashares when the account identifier being called is a producer account identifier.',
      operationId: 'POST_DescribeDataSharesForProducer',
    },
  })
