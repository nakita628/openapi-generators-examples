import { Elysia, t } from 'elysia'
import { ActionDescribestacksetoperationModel } from './model'

export const actionDescribestacksetoperation = new Elysia()
  .get('/#Action=DescribeStackSetOperation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestacksetoperationModel.GET_DescribeStackSetOperationQuery,
    headers: ActionDescribestacksetoperationModel.GET_DescribeStackSetOperationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the description of the specified StackSet operation.',
      operationId: 'GET_DescribeStackSetOperation',
    },
  })
  .post('/#Action=DescribeStackSetOperation', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestacksetoperationModel.POST_DescribeStackSetOperationQuery,
    headers: ActionDescribestacksetoperationModel.POST_DescribeStackSetOperationHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the description of the specified StackSet operation.',
      operationId: 'POST_DescribeStackSetOperation',
    },
  })
