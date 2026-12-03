import { Elysia, t } from 'elysia'
import { ActionCancelinstancerefreshModel } from './model'

export const actionCancelinstancerefresh = new Elysia()
  .get('/#Action=CancelInstanceRefresh', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelinstancerefreshModel.GET_CancelInstanceRefreshQuery,
    headers: ActionCancelinstancerefreshModel.GET_CancelInstanceRefreshHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels an instance refresh or rollback that is in progress. If an instance refresh or rollback is not in progress, an <code>ActiveInstanceRefreshNotFound</code> error occurs.</p> <p>This operation is part of the <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html">instance refresh feature</a> in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group after you make configuration changes.</p> <p>When you cancel an instance refresh, this does not roll back any changes that it made. Use the <a>RollbackInstanceRefresh</a> API to roll back instead.</p>',
      operationId: 'GET_CancelInstanceRefresh',
    },
  })
  .post('/#Action=CancelInstanceRefresh', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCancelinstancerefreshModel.POST_CancelInstanceRefreshQuery,
    headers: ActionCancelinstancerefreshModel.POST_CancelInstanceRefreshHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Cancels an instance refresh or rollback that is in progress. If an instance refresh or rollback is not in progress, an <code>ActiveInstanceRefreshNotFound</code> error occurs.</p> <p>This operation is part of the <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html">instance refresh feature</a> in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group after you make configuration changes.</p> <p>When you cancel an instance refresh, this does not roll back any changes that it made. Use the <a>RollbackInstanceRefresh</a> API to roll back instead.</p>',
      operationId: 'POST_CancelInstanceRefresh',
    },
  })
