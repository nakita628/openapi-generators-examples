import { Elysia, t } from 'elysia'
import { ActionDescribelifecyclehooksModel } from './model'

export const actionDescribelifecyclehooks = new Elysia()
  .get('/#Action=DescribeLifecycleHooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelifecyclehooksModel.GET_DescribeLifecycleHooksQuery,
    headers: ActionDescribelifecyclehooksModel.GET_DescribeLifecycleHooksHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the lifecycle hooks for the specified Auto Scaling group.',
      operationId: 'GET_DescribeLifecycleHooks',
    },
  })
  .post('/#Action=DescribeLifecycleHooks', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelifecyclehooksModel.POST_DescribeLifecycleHooksQuery,
    headers: ActionDescribelifecyclehooksModel.POST_DescribeLifecycleHooksHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Gets information about the lifecycle hooks for the specified Auto Scaling group.',
      operationId: 'POST_DescribeLifecycleHooks',
    },
  })
