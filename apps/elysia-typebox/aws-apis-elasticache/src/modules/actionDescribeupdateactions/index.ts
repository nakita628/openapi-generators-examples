import { Elysia, t } from 'elysia'
import { TStampSchema } from '../../components/schemas'
import { ActionDescribeupdateactionsModel } from './model'

export const actionDescribeupdateactions = new Elysia()
  .model({ TStamp: TStampSchema })
  .get('/#Action=DescribeUpdateActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeupdateactionsModel.GET_DescribeUpdateActionsQuery,
    headers: ActionDescribeupdateactionsModel.GET_DescribeUpdateActionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns details of the update actions ',
      operationId: 'GET_DescribeUpdateActions',
    },
  })
  .post('/#Action=DescribeUpdateActions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeupdateactionsModel.POST_DescribeUpdateActionsQuery,
    headers: ActionDescribeupdateactionsModel.POST_DescribeUpdateActionsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns details of the update actions ',
      operationId: 'POST_DescribeUpdateActions',
    },
  })
