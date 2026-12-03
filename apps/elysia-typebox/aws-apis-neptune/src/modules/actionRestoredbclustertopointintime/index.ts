import { Elysia, t } from 'elysia'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../../components/schemas'
import { ActionRestoredbclustertopointintimeModel } from './model'

export const actionRestoredbclustertopointintime = new Elysia()
  .model({ DoubleOptional: DoubleOptionalSchema, String: StringSchema, Tag: TagSchema })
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
      495: t.Void(),
      496: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <a>CreateDBInstance</a> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note>',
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
      495: t.Void(),
      496: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Restores a DB cluster to an arbitrary point in time. Users can restore to any point in time before <code>LatestRestorableTime</code> for up to <code>BackupRetentionPeriod</code> days. The target DB cluster is created from the source DB cluster with the same configuration as the original DB cluster, except that the new DB cluster is created with the default DB security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <a>CreateDBInstance</a> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterToPointInTime</code> action has completed and the DB cluster is available.</p> </note>',
      operationId: 'POST_RestoreDBClusterToPointInTime',
    },
  })
