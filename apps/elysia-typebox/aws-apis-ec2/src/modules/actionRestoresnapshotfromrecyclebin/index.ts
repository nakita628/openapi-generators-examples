import { Elysia, t } from 'elysia'
import { ActionRestoresnapshotfromrecyclebinModel } from './model'

export const actionRestoresnapshotfromrecyclebin = new Elysia()
  .get('/#Action=RestoreSnapshotFromRecycleBin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoresnapshotfromrecyclebinModel.GET_RestoreSnapshotFromRecycleBinQuery,
    headers: ActionRestoresnapshotfromrecyclebinModel.GET_RestoreSnapshotFromRecycleBinHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Restores a snapshot from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin-working-with-snaps.html#recycle-bin-restore-snaps">Restore snapshots from the Recycle Bin</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
      operationId: 'GET_RestoreSnapshotFromRecycleBin',
    },
  })
  .post('/#Action=RestoreSnapshotFromRecycleBin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoresnapshotfromrecyclebinModel.POST_RestoreSnapshotFromRecycleBinQuery,
    headers: ActionRestoresnapshotfromrecyclebinModel.POST_RestoreSnapshotFromRecycleBinHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Restores a snapshot from the Recycle Bin. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/recycle-bin-working-with-snaps.html#recycle-bin-restore-snaps">Restore snapshots from the Recycle Bin</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
      operationId: 'POST_RestoreSnapshotFromRecycleBin',
    },
  })
