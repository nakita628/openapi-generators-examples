import { Elysia, t } from 'elysia'
import { ActionDescribestackresourceModel } from './model'

export const actionDescribestackresource = new Elysia()
  .get('/#Action=DescribeStackResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestackresourceModel.GET_DescribeStackResourceQuery,
    headers: ActionDescribestackresourceModel.GET_DescribeStackResourceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a description of the specified resource in the specified stack.</p> <p>For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.</p>',
      operationId: 'GET_DescribeStackResource',
    },
  })
  .post('/#Action=DescribeStackResource', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestackresourceModel.POST_DescribeStackResourceQuery,
    headers: ActionDescribestackresourceModel.POST_DescribeStackResourceHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a description of the specified resource in the specified stack.</p> <p>For deleted stacks, DescribeStackResource returns resource information for up to 90 days after the stack has been deleted.</p>',
      operationId: 'POST_DescribeStackResource',
    },
  })
