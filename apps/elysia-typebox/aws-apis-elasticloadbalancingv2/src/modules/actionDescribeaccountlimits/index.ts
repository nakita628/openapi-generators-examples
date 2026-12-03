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
        '<p>Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-limits.html">Quotas for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-limits.html">Quotas for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/quotas-limits.html">Quotas for your Gateway Load Balancers</a> </p> </li> </ul>',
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
        '<p>Describes the current Elastic Load Balancing resource limits for your Amazon Web Services account.</p> <p>For more information, see the following:</p> <ul> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-limits.html">Quotas for your Application Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-limits.html">Quotas for your Network Load Balancers</a> </p> </li> <li> <p> <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/quotas-limits.html">Quotas for your Gateway Load Balancers</a> </p> </li> </ul>',
      operationId: 'POST_DescribeAccountLimits',
    },
  })
