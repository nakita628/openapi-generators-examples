import { Elysia, t } from 'elysia'
import { ActionDescribelistenersModel } from './model'

export const actionDescribelisteners = new Elysia()
  .get('/#Action=DescribeListeners', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelistenersModel.GET_DescribeListenersQuery,
    headers: ActionDescribelistenersModel.GET_DescribeListenersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
      operationId: 'GET_DescribeListeners',
    },
  })
  .post('/#Action=DescribeListeners', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelistenersModel.POST_DescribeListenersQuery,
    headers: ActionDescribelistenersModel.POST_DescribeListenersHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the specified listeners or the listeners for the specified Application Load Balancer, Network Load Balancer, or Gateway Load Balancer. You must specify either a load balancer or one or more listeners.',
      operationId: 'POST_DescribeListeners',
    },
  })
