import { Elysia, t } from 'elysia'
import { ActionDescribeaccountlimitsModel } from './model'

export const actionDescribeaccountlimits = new Elysia()
  .get('/#Action=DescribeAccountLimits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountlimitsModel.GET_DescribeAccountLimitsQuery,
    headers: ActionDescribeaccountlimitsModel.GET_DescribeAccountLimitsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the current Amazon EC2 Auto Scaling resource quotas for your account.</p> <p>When you establish an Amazon Web Services account, the account has initial quotas on the maximum number of Auto Scaling groups and launch configurations that you can create in a given Region. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-quotas.html">Quotas for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'GET_DescribeAccountLimits',
    },
  })
  .post('/#Action=DescribeAccountLimits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountlimitsModel.POST_DescribeAccountLimitsQuery,
    headers: ActionDescribeaccountlimitsModel.POST_DescribeAccountLimitsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the current Amazon EC2 Auto Scaling resource quotas for your account.</p> <p>When you establish an Amazon Web Services account, the account has initial quotas on the maximum number of Auto Scaling groups and launch configurations that you can create in a given Region. For more information, see <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-quotas.html">Quotas for Amazon EC2 Auto Scaling</a> in the <i>Amazon EC2 Auto Scaling User Guide</i>.</p>',
      operationId: 'POST_DescribeAccountLimits',
    },
  })
