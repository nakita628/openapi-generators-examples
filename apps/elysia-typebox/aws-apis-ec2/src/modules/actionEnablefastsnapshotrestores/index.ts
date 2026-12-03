import { Elysia, t } from 'elysia'
import { ActionEnablefastsnapshotrestoresModel } from './model'

export const actionEnablefastsnapshotrestores = new Elysia()
  .get('/#Action=EnableFastSnapshotRestores', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablefastsnapshotrestoresModel.GET_EnableFastSnapshotRestoresQuery,
    headers: ActionEnablefastsnapshotrestoresModel.GET_EnableFastSnapshotRestoresHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables fast snapshot restores for the specified snapshots in the specified Availability Zones.</p> <p>You get the full benefit of fast snapshot restores after they enter the <code>enabled</code> state. To get the current state of fast snapshot restores, use <a>DescribeFastSnapshotRestores</a>. To disable fast snapshot restores, use <a>DisableFastSnapshotRestores</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-fast-snapshot-restore.html">Amazon EBS fast snapshot restore</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'GET_EnableFastSnapshotRestores',
    },
  })
  .post('/#Action=EnableFastSnapshotRestores', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablefastsnapshotrestoresModel.POST_EnableFastSnapshotRestoresQuery,
    headers: ActionEnablefastsnapshotrestoresModel.POST_EnableFastSnapshotRestoresHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Enables fast snapshot restores for the specified snapshots in the specified Availability Zones.</p> <p>You get the full benefit of fast snapshot restores after they enter the <code>enabled</code> state. To get the current state of fast snapshot restores, use <a>DescribeFastSnapshotRestores</a>. To disable fast snapshot restores, use <a>DisableFastSnapshotRestores</a>.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ebs-fast-snapshot-restore.html">Amazon EBS fast snapshot restore</a> in the <i>Amazon Elastic Compute Cloud User Guide</i>.</p>',
      operationId: 'POST_EnableFastSnapshotRestores',
    },
  })
