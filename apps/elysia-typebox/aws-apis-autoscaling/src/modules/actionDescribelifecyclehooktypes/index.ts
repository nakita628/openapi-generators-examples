import { Elysia, t } from 'elysia'
import { ActionDescribelifecyclehooktypesModel } from './model'

export const actionDescribelifecyclehooktypes = new Elysia()
  .get('/#Action=DescribeLifecycleHookTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelifecyclehooktypesModel.GET_DescribeLifecycleHookTypesQuery,
    headers: ActionDescribelifecyclehooktypesModel.GET_DescribeLifecycleHookTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the available types of lifecycle hooks.</p> <p>The following hook types are supported:</p> <ul> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCHING</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATING</code> </p> </li> </ul>',
      operationId: 'GET_DescribeLifecycleHookTypes',
    },
  })
  .post('/#Action=DescribeLifecycleHookTypes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelifecyclehooktypesModel.POST_DescribeLifecycleHookTypesQuery,
    headers: ActionDescribelifecyclehooktypesModel.POST_DescribeLifecycleHookTypesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the available types of lifecycle hooks.</p> <p>The following hook types are supported:</p> <ul> <li> <p> <code>autoscaling:EC2_INSTANCE_LAUNCHING</code> </p> </li> <li> <p> <code>autoscaling:EC2_INSTANCE_TERMINATING</code> </p> </li> </ul>',
      operationId: 'POST_DescribeLifecycleHookTypes',
    },
  })
