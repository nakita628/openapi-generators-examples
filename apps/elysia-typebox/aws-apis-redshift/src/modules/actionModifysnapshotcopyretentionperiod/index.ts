import { Elysia, t } from 'elysia'
import { ActionModifysnapshotcopyretentionperiodModel } from './model'

export const actionModifysnapshotcopyretentionperiod = new Elysia()
  .get('/#Action=ModifySnapshotCopyRetentionPeriod', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifysnapshotcopyretentionperiodModel.GET_ModifySnapshotCopyRetentionPeriodQuery,
    headers:
      ActionModifysnapshotcopyretentionperiodModel.GET_ModifySnapshotCopyRetentionPeriodHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
      operationId: 'GET_ModifySnapshotCopyRetentionPeriod',
    },
  })
  .post('/#Action=ModifySnapshotCopyRetentionPeriod', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifysnapshotcopyretentionperiodModel.POST_ModifySnapshotCopyRetentionPeriodQuery,
    headers:
      ActionModifysnapshotcopyretentionperiodModel.POST_ModifySnapshotCopyRetentionPeriodHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
      operationId: 'POST_ModifySnapshotCopyRetentionPeriod',
    },
  })
