import { Elysia, t } from 'elysia'
import { ActionExitstandbyModel } from './model'

export const actionExitstandby = new Elysia()
  .get('/#Action=ExitStandby', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionExitstandbyModel.GET_ExitStandbyQuery,
    headers: ActionExitstandbyModel.GET_ExitStandbyHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Moves the specified instances out of the standby state.</p> <p>After you put the instances back in service, the desired capacity is incremented.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html">Temporarily removing instances from your Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_ExitStandby',
    },
  })
  .post('/#Action=ExitStandby', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionExitstandbyModel.POST_ExitStandbyQuery,
    headers: ActionExitstandbyModel.POST_ExitStandbyHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Moves the specified instances out of the standby state.</p> <p>After you put the instances back in service, the desired capacity is incremented.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html">Temporarily removing instances from your Auto Scaling group</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_ExitStandby',
    },
  })
