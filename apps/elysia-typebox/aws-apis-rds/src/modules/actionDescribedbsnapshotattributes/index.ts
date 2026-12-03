import { Elysia, t } from 'elysia'
import { ActionDescribedbsnapshotattributesModel } from './model'

export const actionDescribedbsnapshotattributes = new Elysia()
  .get('/#Action=DescribeDBSnapshotAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbsnapshotattributesModel.GET_DescribeDBSnapshotAttributesQuery,
    headers: ActionDescribedbsnapshotattributesModel.GET_DescribeDBSnapshotAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of DB snapshot attribute names and values for a manual DB snapshot.</p> <p>When sharing snapshots with other Amazon Web Services accounts, <code>DescribeDBSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual DB snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual DB snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <p>To add or remove access for an Amazon Web Services account to copy or restore a manual DB snapshot, or to make the manual DB snapshot public or private, use the <code>ModifyDBSnapshotAttribute</code> API action.</p>',
      operationId: 'GET_DescribeDBSnapshotAttributes',
    },
  })
  .post('/#Action=DescribeDBSnapshotAttributes', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDescribedbsnapshotattributesModel.POST_DescribeDBSnapshotAttributesQuery,
    headers: ActionDescribedbsnapshotattributesModel.POST_DescribeDBSnapshotAttributesHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Returns a list of DB snapshot attribute names and values for a manual DB snapshot.</p> <p>When sharing snapshots with other Amazon Web Services accounts, <code>DescribeDBSnapshotAttributes</code> returns the <code>restore</code> attribute and a list of IDs for the Amazon Web Services accounts that are authorized to copy or restore the manual DB snapshot. If <code>all</code> is included in the list of values for the <code>restore</code> attribute, then the manual DB snapshot is public and can be copied or restored by all Amazon Web Services accounts.</p> <p>To add or remove access for an Amazon Web Services account to copy or restore a manual DB snapshot, or to make the manual DB snapshot public or private, use the <code>ModifyDBSnapshotAttribute</code> API action.</p>',
      operationId: 'POST_DescribeDBSnapshotAttributes',
    },
  })
