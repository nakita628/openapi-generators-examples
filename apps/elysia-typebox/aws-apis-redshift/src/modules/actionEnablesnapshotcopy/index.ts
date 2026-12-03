import { Elysia, t } from 'elysia'
import { ActionEnablesnapshotcopyModel } from './model'

export const actionEnablesnapshotcopy = new Elysia()
  .get('/#Action=EnableSnapshotCopy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablesnapshotcopyModel.GET_EnableSnapshotCopyQuery,
    headers: ActionEnablesnapshotcopyModel.GET_EnableSnapshotCopyHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
      operationId: 'GET_EnableSnapshotCopy',
    },
  })
  .post('/#Action=EnableSnapshotCopy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionEnablesnapshotcopyModel.POST_EnableSnapshotCopyQuery,
    headers: ActionEnablesnapshotcopyModel.POST_EnableSnapshotCopyHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
      487: t.Void(),
      488: t.Void(),
      489: t.Void(),
      490: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
      operationId: 'POST_EnableSnapshotCopy',
    },
  })
