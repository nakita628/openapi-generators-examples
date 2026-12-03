import { Elysia, t } from 'elysia'
import { ActionModifydbclustersnapshotattributeModel } from './model'

export const actionModifydbclustersnapshotattribute = new Elysia()
  .get('/#Action=ModifyDBClusterSnapshotAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbclustersnapshotattributeModel.GET_ModifyDBClusterSnapshotAttributeQuery,
    headers:
      ActionModifydbclustersnapshotattributeModel.GET_ModifyDBClusterSnapshotAttributeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot.</p> <p>To share a manual DB cluster snapshot with other Amazon accounts, specify <code>restore</code> as the <code>AttributeName</code> and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon accounts that are authorized to restore the manual DB cluster snapshot. Use the value <code>all</code> to make the manual DB cluster snapshot public, which means that it can be copied or restored by all Amazon accounts. Do not add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon accounts. If a manual DB cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p> <p>To view which Amazon accounts have access to copy or restore a manual DB cluster snapshot, or whether a manual DB cluster snapshot public or private, use the <a>DescribeDBClusterSnapshotAttributes</a> API action.</p>",
      operationId: 'GET_ModifyDBClusterSnapshotAttribute',
    },
  })
  .post('/#Action=ModifyDBClusterSnapshotAttribute', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbclustersnapshotattributeModel.POST_ModifyDBClusterSnapshotAttributeQuery,
    headers:
      ActionModifydbclustersnapshotattributeModel.POST_ModifyDBClusterSnapshotAttributeHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Adds an attribute and values to, or removes an attribute and values from, a manual DB cluster snapshot.</p> <p>To share a manual DB cluster snapshot with other Amazon accounts, specify <code>restore</code> as the <code>AttributeName</code> and use the <code>ValuesToAdd</code> parameter to add a list of IDs of the Amazon accounts that are authorized to restore the manual DB cluster snapshot. Use the value <code>all</code> to make the manual DB cluster snapshot public, which means that it can be copied or restored by all Amazon accounts. Do not add the <code>all</code> value for any manual DB cluster snapshots that contain private information that you don't want available to all Amazon accounts. If a manual DB cluster snapshot is encrypted, it can be shared, but only by specifying a list of authorized Amazon account IDs for the <code>ValuesToAdd</code> parameter. You can't use <code>all</code> as a value for that parameter in this case.</p> <p>To view which Amazon accounts have access to copy or restore a manual DB cluster snapshot, or whether a manual DB cluster snapshot public or private, use the <a>DescribeDBClusterSnapshotAttributes</a> API action.</p>",
      operationId: 'POST_ModifyDBClusterSnapshotAttribute',
    },
  })
