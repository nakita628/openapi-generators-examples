import { Elysia, t } from 'elysia'
import { ActionDeletestackModel } from './model'

export const actionDeletestack = new Elysia()
  .get('/#Action=DeleteStack', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletestackModel.GET_DeleteStackQuery,
    headers: ActionDeletestackModel.GET_DeleteStackHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
      operationId: 'GET_DeleteStack',
    },
  })
  .post('/#Action=DeleteStack', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletestackModel.POST_DeleteStackQuery,
    headers: ActionDeletestackModel.POST_DeleteStackHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "Deletes a specified stack. Once the call completes successfully, stack deletion starts. Deleted stacks don't show up in the <a>DescribeStacks</a> operation if the deletion has been completed successfully.",
      operationId: 'POST_DeleteStack',
    },
  })
