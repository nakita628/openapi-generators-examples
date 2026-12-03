import { Elysia, t } from 'elysia'
import { ActionListsnapshotsinrecyclebinModel } from './model'

export const actionListsnapshotsinrecyclebin = new Elysia()
  .get('/#Action=ListSnapshotsInRecycleBin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsnapshotsinrecyclebinModel.GET_ListSnapshotsInRecycleBinQuery,
    headers: ActionListsnapshotsinrecyclebinModel.GET_ListSnapshotsInRecycleBinHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Lists one or more snapshots that are currently in the Recycle Bin.',
      operationId: 'GET_ListSnapshotsInRecycleBin',
    },
  })
  .post('/#Action=ListSnapshotsInRecycleBin', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionListsnapshotsinrecyclebinModel.POST_ListSnapshotsInRecycleBinQuery,
    headers: ActionListsnapshotsinrecyclebinModel.POST_ListSnapshotsInRecycleBinHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description: 'Lists one or more snapshots that are currently in the Recycle Bin.',
      operationId: 'POST_ListSnapshotsInRecycleBin',
    },
  })
