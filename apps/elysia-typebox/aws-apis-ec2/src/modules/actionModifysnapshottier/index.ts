import { Elysia, t } from 'elysia'
import { ActionModifysnapshottierModel } from './model'

export const actionModifysnapshottier = new Elysia()
  .get('/#Action=ModifySnapshotTier', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifysnapshottierModel.GET_ModifySnapshotTierQuery,
    headers: ActionModifysnapshottierModel.GET_ModifySnapshotTierHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Archives an Amazon EBS snapshot. When you archive a snapshot, it is converted to a full snapshot that includes all of the blocks of data that were written to the volume at the time the snapshot was created, and moved from the standard tier to the archive tier. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-archive.html">Archive Amazon EBS snapshots</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
      operationId: 'GET_ModifySnapshotTier',
    },
  })
  .post('/#Action=ModifySnapshotTier', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifysnapshottierModel.POST_ModifySnapshotTierQuery,
    headers: ActionModifysnapshottierModel.POST_ModifySnapshotTierHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Archives an Amazon EBS snapshot. When you archive a snapshot, it is converted to a full snapshot that includes all of the blocks of data that were written to the volume at the time the snapshot was created, and moved from the standard tier to the archive tier. For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/snapshot-archive.html">Archive Amazon EBS snapshots</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.',
      operationId: 'POST_ModifySnapshotTier',
    },
  })
