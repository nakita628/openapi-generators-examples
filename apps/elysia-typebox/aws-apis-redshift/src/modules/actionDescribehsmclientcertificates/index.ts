import { Elysia, t } from 'elysia'
import { ActionDescribehsmclientcertificatesModel } from './model'

export const actionDescribehsmclientcertificates = new Elysia()
  .get('/#Action=DescribeHsmClientCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribehsmclientcertificatesModel.GET_DescribeHsmClientCertificatesQuery,
    headers: ActionDescribehsmclientcertificatesModel.GET_DescribeHsmClientCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the specified HSM client certificate. If no certificate ID is specified, returns information about all the HSM certificates owned by your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all HSM client certificates that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all HSM client certificates that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, HSM client certificates are returned regardless of whether they have tag keys or values associated with them.</p>',
      operationId: 'GET_DescribeHsmClientCertificates',
    },
  })
  .post('/#Action=DescribeHsmClientCertificates', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribehsmclientcertificatesModel.POST_DescribeHsmClientCertificatesQuery,
    headers: ActionDescribehsmclientcertificatesModel.POST_DescribeHsmClientCertificatesHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the specified HSM client certificate. If no certificate ID is specified, returns information about all the HSM certificates owned by your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all HSM client certificates that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all HSM client certificates that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, HSM client certificates are returned regardless of whether they have tag keys or values associated with them.</p>',
      operationId: 'POST_DescribeHsmClientCertificates',
    },
  })
