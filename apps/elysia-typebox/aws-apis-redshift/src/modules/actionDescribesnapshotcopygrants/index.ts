import { Elysia, t } from 'elysia'
import { ActionDescribesnapshotcopygrantsModel } from './model'

export const actionDescribesnapshotcopygrants = new Elysia()
  .get('/#Action=DescribeSnapshotCopyGrants', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesnapshotcopygrantsModel.GET_DescribeSnapshotCopyGrantsQuery,
    headers: ActionDescribesnapshotcopygrantsModel.GET_DescribeSnapshotCopyGrantsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of snapshot copy grants owned by the Amazon Web Services account in the destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      operationId: 'GET_DescribeSnapshotCopyGrants',
    },
  })
  .post('/#Action=DescribeSnapshotCopyGrants', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribesnapshotcopygrantsModel.POST_DescribeSnapshotCopyGrantsQuery,
    headers: ActionDescribesnapshotcopygrantsModel.POST_DescribeSnapshotCopyGrantsHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of snapshot copy grants owned by the Amazon Web Services account in the destination region.</p> <p> For more information about managing snapshot copy grants, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-db-encryption.html">Amazon Redshift Database Encryption</a> in the <i>Amazon Redshift Cluster Management Guide</i>. </p>',
      operationId: 'POST_DescribeSnapshotCopyGrants',
    },
  })
