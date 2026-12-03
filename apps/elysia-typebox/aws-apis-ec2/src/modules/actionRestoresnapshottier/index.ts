import { Elysia, t } from 'elysia'
import { ActionRestoresnapshottierModel } from './model'

export const actionRestoresnapshottier = new Elysia()
  .get('/#Action=RestoreSnapshotTier', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoresnapshottierModel.GET_RestoreSnapshotTierQuery,
    headers: ActionRestoresnapshottierModel.GET_RestoreSnapshotTierHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Restores an archived Amazon EBS snapshot for use temporarily or permanently, or modifies the restore period or restore type for a snapshot that was previously temporarily restored.</p> <p>For more information see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/working-with-snapshot-archiving.html#restore-archived-snapshot"> Restore an archived snapshot</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/working-with-snapshot-archiving.html#modify-temp-restore-period"> modify the restore period or restore type for a temporarily restored snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_RestoreSnapshotTier',
    },
  })
  .post('/#Action=RestoreSnapshotTier', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoresnapshottierModel.POST_RestoreSnapshotTierQuery,
    headers: ActionRestoresnapshottierModel.POST_RestoreSnapshotTierHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Restores an archived Amazon EBS snapshot for use temporarily or permanently, or modifies the restore period or restore type for a snapshot that was previously temporarily restored.</p> <p>For more information see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/working-with-snapshot-archiving.html#restore-archived-snapshot"> Restore an archived snapshot</a> and <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/working-with-snapshot-archiving.html#modify-temp-restore-period"> modify the restore period or restore type for a temporarily restored snapshot</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_RestoreSnapshotTier',
    },
  })
