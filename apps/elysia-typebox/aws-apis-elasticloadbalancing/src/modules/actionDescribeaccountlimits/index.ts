import { Elysia, t } from 'elysia'
import { ActionDescribeaccountlimitsModel } from './model'

export const actionDescribeaccountlimits = new Elysia()
  .get('/#Action=DescribeAccountLimits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountlimitsModel.GET_DescribeAccountLimitsQuery,
    headers: ActionDescribeaccountlimitsModel.GET_DescribeAccountLimitsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the current Elastic Load Balancing resource limits for your AWS account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'GET_DescribeAccountLimits',
    },
  })
  .post('/#Action=DescribeAccountLimits', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeaccountlimitsModel.POST_DescribeAccountLimitsQuery,
    headers: ActionDescribeaccountlimitsModel.POST_DescribeAccountLimitsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the current Elastic Load Balancing resource limits for your AWS account.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/classic/elb-limits.html">Limits for Your Classic Load Balancer</a> in the <i>Classic Load Balancers Guide</i>.</p>',
      operationId: 'POST_DescribeAccountLimits',
    },
  })
