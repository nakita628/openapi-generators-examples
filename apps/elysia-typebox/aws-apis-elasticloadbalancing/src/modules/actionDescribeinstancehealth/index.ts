import { Elysia, t } from 'elysia'
import { InstanceSchema, InstanceIdSchema } from '../../components/schemas'
import { ActionDescribeinstancehealthModel } from './model'

export const actionDescribeinstancehealth = new Elysia()
  .model({ Instance: InstanceSchema, InstanceId: InstanceIdSchema })
  .get('/#Action=DescribeInstanceHealth', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstancehealthModel.GET_DescribeInstanceHealthQuery,
    headers: ActionDescribeinstancehealthModel.GET_DescribeInstanceHealthHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the state of the specified instances with respect to the specified load balancer. If no instances are specified, the call describes the state of all instances that are currently registered with the load balancer. If instances are specified, their state is returned even if they are no longer registered with the load balancer. The state of terminated instances is not returned.',
      operationId: 'GET_DescribeInstanceHealth',
    },
  })
  .post('/#Action=DescribeInstanceHealth', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstancehealthModel.POST_DescribeInstanceHealthQuery,
    headers: ActionDescribeinstancehealthModel.POST_DescribeInstanceHealthHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        'Describes the state of the specified instances with respect to the specified load balancer. If no instances are specified, the call describes the state of all instances that are currently registered with the load balancer. If instances are specified, their state is returned even if they are no longer registered with the load balancer. The state of terminated instances is not returned.',
      operationId: 'POST_DescribeInstanceHealth',
    },
  })
