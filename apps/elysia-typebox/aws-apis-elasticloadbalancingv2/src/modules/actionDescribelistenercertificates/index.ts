import { Elysia, t } from 'elysia'
import { ActionDescribelistenercertificatesModel } from './model'

export const actionDescribelistenercertificates = new Elysia()
  .get('/#Action=DescribeListenerCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelistenercertificatesModel.GET_DescribeListenerCertificatesQuery,
    headers: ActionDescribelistenercertificatesModel.GET_DescribeListenerCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the default certificate and the certificate list for the specified HTTPS or TLS listener.</p> <p>If the default certificate is also in the certificate list, it appears twice in the results (once with <code>IsDefault</code> set to true and once with <code>IsDefault</code> set to false).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#https-listener-certificates">SSL certificates</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#tls-listener-certificate">Server certificates</a> in the <i>Network Load Balancers Guide</i>.</p>',
      operationId: 'GET_DescribeListenerCertificates',
    },
  })
  .post('/#Action=DescribeListenerCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribelistenercertificatesModel.POST_DescribeListenerCertificatesQuery,
    headers: ActionDescribelistenercertificatesModel.POST_DescribeListenerCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Describes the default certificate and the certificate list for the specified HTTPS or TLS listener.</p> <p>If the default certificate is also in the certificate list, it appears twice in the results (once with <code>IsDefault</code> set to true and once with <code>IsDefault</code> set to false).</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#https-listener-certificates">SSL certificates</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#tls-listener-certificate">Server certificates</a> in the <i>Network Load Balancers Guide</i>.</p>',
      operationId: 'POST_DescribeListenerCertificates',
    },
  })
