import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionRestoredbclustertopointintimeModel } from './model'

export const actionRestoredbclustertopointintime = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=RestoreDBClusterToPointInTime', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoredbclustertopointintimeModel.GET_RestoreDBClusterToPointInTimeQuery,
    headers: ActionRestoredbclustertopointintimeModel.GET_RestoreDBClusterToPointInTimeHeaders,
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
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Restores a cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target cluster is created from the source cluster with the same configuration as the original cluster, except that the new cluster is created with the default security group. ',
      operationId: 'GET_RestoreDBClusterToPointInTime',
    },
  })
  .post('/#Action=RestoreDBClusterToPointInTime', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoredbclustertopointintimeModel.POST_RestoreDBClusterToPointInTimeQuery,
    headers: ActionRestoredbclustertopointintimeModel.POST_RestoreDBClusterToPointInTimeHeaders,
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
      491: t.Void(),
      492: t.Void(),
      493: t.Void(),
      494: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Restores a cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target cluster is created from the source cluster with the same configuration as the original cluster, except that the new cluster is created with the default security group. ',
      operationId: 'POST_RestoreDBClusterToPointInTime',
    },
  })
