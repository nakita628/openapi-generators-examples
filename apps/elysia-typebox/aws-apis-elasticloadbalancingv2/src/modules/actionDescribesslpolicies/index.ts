import { Elysia, t } from 'elysia'
import { ActionDescribesslpoliciesModel } from './model'

export const actionDescribesslpolicies = new Elysia()
  .get('/#Action=DescribeSSLPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesslpoliciesModel.GET_DescribeSSLPoliciesQuery,
    headers: ActionDescribesslpoliciesModel.GET_DescribeSSLPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified policies or all policies used for SSL negotiation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      operationId: 'GET_DescribeSSLPolicies',
    },
  })
  .post('/#Action=DescribeSSLPolicies', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesslpoliciesModel.POST_DescribeSSLPoliciesQuery,
    headers: ActionDescribesslpoliciesModel.POST_DescribeSSLPoliciesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the specified policies or all policies used for SSL negotiation.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      operationId: 'POST_DescribeSSLPolicies',
    },
  })
