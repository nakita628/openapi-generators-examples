import { Elysia, t } from 'elysia'
import { ActionDescribestackinstanceModel } from './model'

export const actionDescribestackinstance = new Elysia()
  .get('/#Action=DescribeStackInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestackinstanceModel.GET_DescribeStackInstanceQuery,
    headers: ActionDescribestackinstanceModel.GET_DescribeStackInstanceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region.</p> <p>For a list of stack instances that are associated with a specific StackSet, use <a>ListStackInstances</a>.</p>",
      operationId: 'GET_DescribeStackInstance',
    },
  })
  .post('/#Action=DescribeStackInstance', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestackinstanceModel.POST_DescribeStackInstanceQuery,
    headers: ActionDescribestackinstanceModel.POST_DescribeStackInstanceHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns the stack instance that's associated with the specified StackSet, Amazon Web Services account, and Amazon Web Services Region.</p> <p>For a list of stack instances that are associated with a specific StackSet, use <a>ListStackInstances</a>.</p>",
      operationId: 'POST_DescribeStackInstance',
    },
  })
