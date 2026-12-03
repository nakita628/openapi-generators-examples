import { Elysia, t } from 'elysia'
import { ActionDisablefastsnapshotrestoresModel } from './model'

export const actionDisablefastsnapshotrestores = new Elysia()
  .get('/#Action=DisableFastSnapshotRestores', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablefastsnapshotrestoresModel.GET_DisableFastSnapshotRestoresQuery,
    headers: ActionDisablefastsnapshotrestoresModel.GET_DisableFastSnapshotRestoresHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables fast snapshot restores for the specified snapshots in the specified Availability Zones.',
      operationId: 'GET_DisableFastSnapshotRestores',
    },
  })
  .post('/#Action=DisableFastSnapshotRestores', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDisablefastsnapshotrestoresModel.POST_DisableFastSnapshotRestoresQuery,
    headers: ActionDisablefastsnapshotrestoresModel.POST_DisableFastSnapshotRestoresHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        'Disables fast snapshot restores for the specified snapshots in the specified Availability Zones.',
      operationId: 'POST_DisableFastSnapshotRestores',
    },
  })
