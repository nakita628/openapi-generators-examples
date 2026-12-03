import { Elysia, t } from 'elysia'
import { ActionDescribeclusterparametersModel } from './model'

export const actionDescribeclusterparameters = new Elysia()
  .get('/#Action=DescribeClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclusterparametersModel.GET_DescribeClusterParametersQuery,
    headers: ActionDescribeclusterparametersModel.GET_DescribeClusterParametersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a detailed list of parameters contained within the specified Amazon Redshift parameter group. For each parameter the response includes information such as parameter name, description, data type, value, whether the parameter value is modifiable, and so on.</p> <p>You can specify <i>source</i> filter to retrieve parameters of only specific type. For example, to retrieve parameters that were modified by a user action such as from <a>ModifyClusterParameterGroup</a>, you can specify <i>source</i> equal to <i>user</i>.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_DescribeClusterParameters',
    },
  })
  .post('/#Action=DescribeClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclusterparametersModel.POST_DescribeClusterParametersQuery,
    headers: ActionDescribeclusterparametersModel.POST_DescribeClusterParametersHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a detailed list of parameters contained within the specified Amazon Redshift parameter group. For each parameter the response includes information such as parameter name, description, data type, value, whether the parameter value is modifiable, and so on.</p> <p>You can specify <i>source</i> filter to retrieve parameters of only specific type. For example, to retrieve parameters that were modified by a user action such as from <a>ModifyClusterParameterGroup</a>, you can specify <i>source</i> equal to <i>user</i>.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_DescribeClusterParameters',
    },
  })
