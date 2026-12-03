import { Elysia, t } from 'elysia'
import { ActionDescribedbclustersnapshotattributesModel } from './model'

export const actionDescribedbclustersnapshotattributes = new Elysia()
  .get('/#Action=DescribeDBClusterSnapshotAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribedbclustersnapshotattributesModel.GET_DescribeDBClusterSnapshotAttributesQuery,
    headers:
      ActionDescribedbclustersnapshotattributesModel.GET_DescribeDBClusterSnapshotAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When you share snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p>',
      operationId: 'GET_DescribeDBClusterSnapshotAttributes',
    },
  })
  .post('/#Action=DescribeDBClusterSnapshotAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query:
      ActionDescribedbclustersnapshotattributesModel.POST_DescribeDBClusterSnapshotAttributesQuery,
    headers:
      ActionDescribedbclustersnapshotattributesModel.POST_DescribeDBClusterSnapshotAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When you share snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p>',
      operationId: 'POST_DescribeDBClusterSnapshotAttributes',
    },
  })
