import { Elysia, t } from 'elysia'
import { FilterSchema, FilterValueListSchema, StringSchema } from '../../components/schemas'
import { ActionDescribedbclustersnapshotsModel } from './model'

export const actionDescribedbclustersnapshots = new Elysia()
  .model({ Filter: FilterSchema, FilterValueList: FilterValueListSchema, String: StringSchema })
  .get('/#Action=DescribeDBClusterSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclustersnapshotsModel.GET_DescribeDBClusterSnapshotsQuery,
    headers: ActionDescribedbclustersnapshotsModel.GET_DescribeDBClusterSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about DB cluster snapshots. This API action supports pagination.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'GET_DescribeDBClusterSnapshots',
    },
  })
  .post('/#Action=DescribeDBClusterSnapshots', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbclustersnapshotsModel.POST_DescribeDBClusterSnapshotsQuery,
    headers: ActionDescribedbclustersnapshotsModel.POST_DescribeDBClusterSnapshotsHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns information about DB cluster snapshots. This API action supports pagination.</p> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'POST_DescribeDBClusterSnapshots',
    },
  })
