import { Elysia, t } from 'elysia'
import { ActionTerminateinstanceinautoscalinggroupModel } from './model'

export const actionTerminateinstanceinautoscalinggroup = new Elysia()
  .get('/#Action=TerminateInstanceInAutoScalingGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionTerminateinstanceinautoscalinggroupModel.GET_TerminateInstanceInAutoScalingGroupQuery,
    headers:
      ActionTerminateinstanceinautoscalinggroupModel.GET_TerminateInstanceInAutoScalingGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Terminates the specified instance and optionally adjusts the desired group size. This operation cannot be called on instances in a warm pool.</p> <p>This call simply makes a termination request. The instance is not terminated immediately. When an instance is terminated, the instance status changes to <code>terminated</code>. You can\'t connect to or start an instance after you\'ve terminated it.</p> <p>If you do not specify the option to decrement the desired capacity, Amazon EC2 Auto Scaling launches instances to replace the ones that are terminated. </p> <p>By default, Amazon EC2 Auto Scaling balances instances across all Availability Zones. If you decrement the desired capacity, your Auto Scaling group can become unbalanced between Availability Zones. Amazon EC2 Auto Scaling tries to rebalance the group, and rebalancing might terminate instances in other zones. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html#AutoScalingBehavior.InstanceUsage">Rebalancing activities</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_TerminateInstanceInAutoScalingGroup',
    },
  })
  .post('/#Action=TerminateInstanceInAutoScalingGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionTerminateinstanceinautoscalinggroupModel.POST_TerminateInstanceInAutoScalingGroupQuery,
    headers:
      ActionTerminateinstanceinautoscalinggroupModel.POST_TerminateInstanceInAutoScalingGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Terminates the specified instance and optionally adjusts the desired group size. This operation cannot be called on instances in a warm pool.</p> <p>This call simply makes a termination request. The instance is not terminated immediately. When an instance is terminated, the instance status changes to <code>terminated</code>. You can\'t connect to or start an instance after you\'ve terminated it.</p> <p>If you do not specify the option to decrement the desired capacity, Amazon EC2 Auto Scaling launches instances to replace the ones that are terminated. </p> <p>By default, Amazon EC2 Auto Scaling balances instances across all Availability Zones. If you decrement the desired capacity, your Auto Scaling group can become unbalanced between Availability Zones. Amazon EC2 Auto Scaling tries to rebalance the group, and rebalancing might terminate instances in other zones. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/auto-scaling-benefits.html#AutoScalingBehavior.InstanceUsage">Rebalancing activities</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_TerminateInstanceInAutoScalingGroup',
    },
  })
