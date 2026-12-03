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
        '<p>Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When sharing snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual DB cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual DB cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <p>To add or remove access for an Amazon Web Services account to copy or restore a manual DB cluster snapshot, or to make the manual DB cluster snapshot public or private, use the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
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
        '<p>Returns a list of DB cluster snapshot attribute names and values for a manual DB cluster snapshot.</p> <p>When sharing snapshots with other Amazon Web Services accounts, <code>DescribeDBClusterSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual DB cluster snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual DB cluster snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <p>To add or remove access for an Amazon Web Services account to copy or restore a manual DB cluster snapshot, or to make the manual DB cluster snapshot public or private, use the <code>ModifyDBClusterSnapshotAttribute</code> API action.</p>',
      operationId: 'POST_DescribeDBClusterSnapshotAttributes',
    },
  })
