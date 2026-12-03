import { Elysia, t } from 'elysia'
import { ActionSetinstanceprotectionModel } from './model'

export const actionSetinstanceprotection = new Elysia()
  .get('/#Action=SetInstanceProtection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetinstanceprotectionModel.GET_SetInstanceProtectionQuery,
    headers: ActionSetinstanceprotectionModel.GET_SetInstanceProtectionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the instance protection settings of the specified instances. This operation cannot be called on instances in a warm pool.</p> <p>For more information about preventing instances that are part of an Auto Scaling group from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you exceed your maximum limit of instance IDs, which is 50 per Auto Scaling group, the call fails.</p>',
      operationId: 'GET_SetInstanceProtection',
    },
  })
  .post('/#Action=SetInstanceProtection', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetinstanceprotectionModel.POST_SetInstanceProtectionQuery,
    headers: ActionSetinstanceprotectionModel.POST_SetInstanceProtectionHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Updates the instance protection settings of the specified instances. This operation cannot be called on instances in a warm pool.</p> <p>For more information about preventing instances that are part of an Auto Scaling group from terminating on scale in, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-instance-protection.html">Using instance scale-in protection</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p> <p>If you exceed your maximum limit of instance IDs, which is 50 per Auto Scaling group, the call fails.</p>',
      operationId: 'POST_SetInstanceProtection',
    },
  })
