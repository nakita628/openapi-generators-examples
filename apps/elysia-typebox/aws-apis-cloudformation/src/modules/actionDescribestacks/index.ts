import { Elysia, t } from 'elysia'
import { ActionDescribestacksModel } from './model'

export const actionDescribestacks = new Elysia()
  .get('/#Action=DescribeStacks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestacksModel.GET_DescribeStacksQuery,
    headers: ActionDescribestacksModel.GET_DescribeStacksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
      operationId: 'GET_DescribeStacks',
    },
  })
  .post('/#Action=DescribeStacks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribestacksModel.POST_DescribeStacksQuery,
    headers: ActionDescribestacksModel.POST_DescribeStacksHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Returns the description for the specified stack; if no stack name was specified, then it returns the description for all the stacks created.</p> <note> <p>If the stack doesn't exist, an <code>ValidationError</code> is returned.</p> </note>",
      operationId: 'POST_DescribeStacks',
    },
  })
