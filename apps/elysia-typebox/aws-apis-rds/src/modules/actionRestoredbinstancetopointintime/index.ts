import { Elysia, t } from 'elysia'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../../components/schemas'
import { ActionRestoredbinstancetopointintimeModel } from './model'

export const actionRestoredbinstancetopointintime = new Elysia()
  .model({ ProcessorFeature: ProcessorFeatureSchema, String: StringSchema, Tag: TagSchema })
  .get('/#Action=RestoreDBInstanceToPointInTime', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoredbinstancetopointintimeModel.GET_RestoreDBInstanceToPointInTimeQuery,
    headers: ActionRestoredbinstancetopointintimeModel.GET_RestoreDBInstanceToPointInTimeHeaders,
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
      497: t.Void(),
      498: t.Void(),
      499: t.Void(),
      500: t.Void(),
      501: t.Void(),
      502: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property.</p> <p>The target database is created with most of the original configuration, but in a system-selected Availability Zone, with the default security group, the default subnet group, and the default DB parameter group. By default, the new DB instance is created as a single-AZ deployment except when the instance is a SQL Server instance that has an option group that is associated with mirroring; in this case, the instance becomes a mirrored deployment and not a single-AZ deployment.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterToPointInTime</code>.</p> </note>",
      operationId: 'GET_RestoreDBInstanceToPointInTime',
    },
  })
  .post('/#Action=RestoreDBInstanceToPointInTime', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoredbinstancetopointintimeModel.POST_RestoreDBInstanceToPointInTimeQuery,
    headers: ActionRestoredbinstancetopointintimeModel.POST_RestoreDBInstanceToPointInTimeHeaders,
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
      497: t.Void(),
      498: t.Void(),
      499: t.Void(),
      500: t.Void(),
      501: t.Void(),
      502: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>Restores a DB instance to an arbitrary point in time. You can restore to any point in time before the time identified by the LatestRestorableTime property. You can restore to a point up to the number of days specified by the BackupRetentionPeriod property.</p> <p>The target database is created with most of the original configuration, but in a system-selected Availability Zone, with the default security group, the default subnet group, and the default DB parameter group. By default, the new DB instance is created as a single-AZ deployment except when the instance is a SQL Server instance that has an option group that is associated with mirroring; in this case, the instance becomes a mirrored deployment and not a single-AZ deployment.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterToPointInTime</code>.</p> </note>",
      operationId: 'POST_RestoreDBInstanceToPointInTime',
    },
  })
