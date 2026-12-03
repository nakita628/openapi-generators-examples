import { Elysia, t } from 'elysia'
import { ActionDescribewarmpoolModel } from './model'

export const actionDescribewarmpool = new Elysia()
  .get('/#Action=DescribeWarmPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribewarmpoolModel.GET_DescribeWarmPoolQuery,
    headers: ActionDescribewarmpoolModel.GET_DescribeWarmPoolHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets information about a warm pool and its instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_DescribeWarmPool',
    },
  })
  .post('/#Action=DescribeWarmPool', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribewarmpoolModel.POST_DescribeWarmPoolQuery,
    headers: ActionDescribewarmpoolModel.POST_DescribeWarmPoolHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Gets information about a warm pool and its instances.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html">Warm pools for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_DescribeWarmPool',
    },
  })
