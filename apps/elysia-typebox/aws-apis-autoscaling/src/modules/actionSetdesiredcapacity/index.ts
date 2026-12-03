import { Elysia, t } from 'elysia'
import { ActionSetdesiredcapacityModel } from './model'

export const actionSetdesiredcapacity = new Elysia()
  .get('/#Action=SetDesiredCapacity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetdesiredcapacityModel.GET_SetDesiredCapacityQuery,
    headers: ActionSetdesiredcapacityModel.GET_SetDesiredCapacityHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the size of the specified Auto Scaling group.</p> <p>If a scale-in activity occurs as a result of a new <code>DesiredCapacity</code> value that is lower than the current size of the group, the Auto Scaling group uses its termination policy to determine which instances to terminate. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-manual-scaling.html">Manual scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_SetDesiredCapacity',
    },
  })
  .post('/#Action=SetDesiredCapacity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionSetdesiredcapacityModel.POST_SetDesiredCapacityQuery,
    headers: ActionSetdesiredcapacityModel.POST_SetDesiredCapacityHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Sets the size of the specified Auto Scaling group.</p> <p>If a scale-in activity occurs as a result of a new <code>DesiredCapacity</code> value that is lower than the current size of the group, the Auto Scaling group uses its termination policy to determine which instances to terminate. </p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-manual-scaling.html">Manual scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_SetDesiredCapacity',
    },
  })
