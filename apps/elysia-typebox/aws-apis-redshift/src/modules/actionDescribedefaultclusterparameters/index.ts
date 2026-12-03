import { Elysia, t } from 'elysia'
import { ActionDescribedefaultclusterparametersModel } from './model'

export const actionDescribedefaultclusterparameters = new Elysia()
  .get('/#Action=DescribeDefaultClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedefaultclusterparametersModel.GET_DescribeDefaultClusterParametersQuery,
    headers:
      ActionDescribedefaultclusterparametersModel.GET_DescribeDefaultClusterParametersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of parameter settings for the specified parameter group family.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_DescribeDefaultClusterParameters',
    },
  })
  .post('/#Action=DescribeDefaultClusterParameters', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedefaultclusterparametersModel.POST_DescribeDefaultClusterParametersQuery,
    headers:
      ActionDescribedefaultclusterparametersModel.POST_DescribeDefaultClusterParametersHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of parameter settings for the specified parameter group family.</p> <p> For more information about parameters and parameter groups, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-parameter-groups.html">Amazon Redshift Parameter Groups</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_DescribeDefaultClusterParameters',
    },
  })
