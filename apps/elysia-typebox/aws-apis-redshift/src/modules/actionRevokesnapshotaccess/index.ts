import { Elysia, t } from 'elysia'
import { ActionRevokesnapshotaccessModel } from './model'

export const actionRevokesnapshotaccess = new Elysia()
  .get('/#Action=RevokeSnapshotAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokesnapshotaccessModel.GET_RevokeSnapshotAccessQuery,
    headers: ActionRevokesnapshotaccessModel.GET_RevokeSnapshotAccessHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'GET_RevokeSnapshotAccess',
    },
  })
  .post('/#Action=RevokeSnapshotAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokesnapshotaccessModel.POST_RevokeSnapshotAccessQuery,
    headers: ActionRevokesnapshotaccessModel.POST_RevokeSnapshotAccessHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void(), 483: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
      operationId: 'POST_RevokeSnapshotAccess',
    },
  })
