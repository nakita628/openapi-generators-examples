import { Elysia, t } from 'elysia'
import { ActionDescribeclusterversionsModel } from './model'

export const actionDescribeclusterversions = new Elysia()
  .get('/#Action=DescribeClusterVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclusterversionsModel.GET_DescribeClusterVersionsQuery,
    headers: ActionDescribeclusterversionsModel.GET_DescribeClusterVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns descriptions of the available Amazon Redshift cluster versions. You can call this operation even before creating any clusters to learn more about the Amazon Redshift versions. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
      operationId: 'GET_DescribeClusterVersions',
    },
  })
  .post('/#Action=DescribeClusterVersions', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribeclusterversionsModel.POST_DescribeClusterVersionsQuery,
    headers: ActionDescribeclusterversionsModel.POST_DescribeClusterVersionsHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Returns descriptions of the available Amazon Redshift cluster versions. You can call this operation even before creating any clusters to learn more about the Amazon Redshift versions. For more information about managing clusters, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-clusters.html">Amazon Redshift Clusters</a> in the <i>Amazon Redshift Cluster Management Guide</i>.',
      operationId: 'POST_DescribeClusterVersions',
    },
  })
