import { Elysia, t } from 'elysia'
import { ActionDescribeinstancerefreshesModel } from './model'

export const actionDescribeinstancerefreshes = new Elysia()
  .get('/#Action=DescribeInstanceRefreshes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstancerefreshesModel.GET_DescribeInstanceRefreshesQuery,
    headers: ActionDescribeinstancerefreshesModel.GET_DescribeInstanceRefreshesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets information about the instance refreshes for the specified Auto Scaling group.</p> <p>This operation is part of the <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html">instance refresh feature</a> in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group after you make configuration changes.</p> <p>To help you determine the status of an instance refresh, Amazon EC2 Auto Scaling returns information about the instance refreshes you previously initiated, including their status, start time, end time, the percentage of the instance refresh that is complete, and the number of instances remaining to update before the instance refresh is complete. If a rollback is initiated while an instance refresh is in progress, Amazon EC2 Auto Scaling also returns information about the rollback of the instance refresh.</p>',
      operationId: 'GET_DescribeInstanceRefreshes',
    },
  })
  .post('/#Action=DescribeInstanceRefreshes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeinstancerefreshesModel.POST_DescribeInstanceRefreshesQuery,
    headers: ActionDescribeinstancerefreshesModel.POST_DescribeInstanceRefreshesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets information about the instance refreshes for the specified Auto Scaling group.</p> <p>This operation is part of the <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/asg-instance-refresh.html">instance refresh feature</a> in Amazon EC2 Auto Scaling, which helps you update instances in your Auto Scaling group after you make configuration changes.</p> <p>To help you determine the status of an instance refresh, Amazon EC2 Auto Scaling returns information about the instance refreshes you previously initiated, including their status, start time, end time, the percentage of the instance refresh that is complete, and the number of instances remaining to update before the instance refresh is complete. If a rollback is initiated while an instance refresh is in progress, Amazon EC2 Auto Scaling also returns information about the rollback of the instance refresh.</p>',
      operationId: 'POST_DescribeInstanceRefreshes',
    },
  })
