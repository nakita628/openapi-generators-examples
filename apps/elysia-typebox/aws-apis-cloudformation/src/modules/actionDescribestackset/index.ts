import { Elysia, t } from 'elysia'
import { ActionDescribestacksetModel } from './model'

export const actionDescribestackset = new Elysia()
  .get('/#Action=DescribeStackSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestacksetModel.GET_DescribeStackSetQuery,
    headers: ActionDescribestacksetModel.GET_DescribeStackSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the description of the specified StackSet.',
      operationId: 'GET_DescribeStackSet',
    },
  })
  .post('/#Action=DescribeStackSet', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestacksetModel.POST_DescribeStackSetQuery,
    headers: ActionDescribestacksetModel.POST_DescribeStackSetHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Returns the description of the specified StackSet.',
      operationId: 'POST_DescribeStackSet',
    },
  })
