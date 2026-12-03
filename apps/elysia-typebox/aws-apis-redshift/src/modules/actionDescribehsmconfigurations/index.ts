import { Elysia, t } from 'elysia'
import { ActionDescribehsmconfigurationsModel } from './model'

export const actionDescribehsmconfigurations = new Elysia()
  .get('/#Action=DescribeHsmConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribehsmconfigurationsModel.GET_DescribeHsmConfigurationsQuery,
    headers: ActionDescribehsmconfigurationsModel.GET_DescribeHsmConfigurationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the specified Amazon Redshift HSM configuration. If no configuration ID is specified, returns information about all the HSM configurations owned by your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all HSM connections that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all HSM connections that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, HSM connections are returned regardless of whether they have tag keys or values associated with them.</p>',
      operationId: 'GET_DescribeHsmConfigurations',
    },
  })
  .post('/#Action=DescribeHsmConfigurations', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribehsmconfigurationsModel.POST_DescribeHsmConfigurationsQuery,
    headers: ActionDescribehsmconfigurationsModel.POST_DescribeHsmConfigurationsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about the specified Amazon Redshift HSM configuration. If no configuration ID is specified, returns information about all the HSM configurations owned by your Amazon Web Services account.</p> <p>If you specify both tag keys and tag values in the same request, Amazon Redshift returns all HSM connections that match any combination of the specified keys and values. For example, if you have <code>owner</code> and <code>environment</code> for tag keys, and <code>admin</code> and <code>test</code> for tag values, all HSM connections that have any combination of those values are returned.</p> <p>If both tag keys and values are omitted from the request, HSM connections are returned regardless of whether they have tag keys or values associated with them.</p>',
      operationId: 'POST_DescribeHsmConfigurations',
    },
  })
