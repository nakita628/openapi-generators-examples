import { Elysia, t } from 'elysia'
import { ActionDeletewarmpoolModel } from './model'

export const actionDeletewarmpool = new Elysia()
  .get('/#Action=DeleteWarmPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletewarmpoolModel.GET_DeleteWarmPoolQuery,
    headers: ActionDeletewarmpoolModel.GET_DeleteWarmPoolHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the warm pool for the specified Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_DeleteWarmPool',
    },
  })
  .post('/#Action=DeleteWarmPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletewarmpoolModel.POST_DeleteWarmPoolQuery,
    headers: ActionDeletewarmpoolModel.POST_DeleteWarmPoolHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the warm pool for the specified Auto Scaling group.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_DeleteWarmPool',
    },
  })
