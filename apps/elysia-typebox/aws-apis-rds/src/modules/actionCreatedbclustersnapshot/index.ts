import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatedbclustersnapshotModel } from './model'

export const actionCreatedbclustersnapshot = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateDBClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbclustersnapshotModel.GET_CreateDBClusterSnapshotQuery,
    headers: ActionCreatedbclustersnapshotModel.GET_CreateDBClusterSnapshotHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a snapshot of a DB cluster.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'GET_CreateDBClusterSnapshot',
    },
  })
  .post('/#Action=CreateDBClusterSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbclustersnapshotModel.POST_CreateDBClusterSnapshotQuery,
    headers: ActionCreatedbclustersnapshotModel.POST_CreateDBClusterSnapshotHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a snapshot of a DB cluster.</p> <p>For more information on Amazon Aurora, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide</i>.</p>',
      operationId: 'POST_CreateDBClusterSnapshot',
    },
  })
