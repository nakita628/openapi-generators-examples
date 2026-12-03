import { Elysia, t } from 'elysia'
import { ActionEnterstandbyModel } from './model'

export const actionEnterstandby = new Elysia()
  .get('/#Action=EnterStandby', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnterstandbyModel.GET_EnterStandbyQuery,
    headers: ActionEnterstandbyModel.GET_EnterStandbyHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Moves the specified instances into the standby state.</p> <p>If you choose to decrement the desired capacity of the Auto Scaling group, the instances can enter standby as long as the desired capacity of the Auto Scaling group after the instances are placed into standby is equal to or greater than the minimum capacity of the group.</p> <p>If you choose not to decrement the desired capacity of the Auto Scaling group, the Auto Scaling group launches new instances to replace the instances on standby.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html">Temporarily removing instances from your Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_EnterStandby',
    },
  })
  .post('/#Action=EnterStandby', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnterstandbyModel.POST_EnterStandbyQuery,
    headers: ActionEnterstandbyModel.POST_EnterStandbyHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Moves the specified instances into the standby state.</p> <p>If you choose to decrement the desired capacity of the Auto Scaling group, the instances can enter standby as long as the desired capacity of the Auto Scaling group after the instances are placed into standby is equal to or greater than the minimum capacity of the group.</p> <p>If you choose not to decrement the desired capacity of the Auto Scaling group, the Auto Scaling group launches new instances to replace the instances on standby.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html">Temporarily removing instances from your Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_EnterStandby',
    },
  })
