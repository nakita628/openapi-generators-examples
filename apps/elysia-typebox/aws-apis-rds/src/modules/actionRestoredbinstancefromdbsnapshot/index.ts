import { Elysia, t } from 'elysia'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../../components/schemas'
import { ActionRestoredbinstancefromdbsnapshotModel } from './model'

export const actionRestoredbinstancefromdbsnapshot = new Elysia()
  .model({ ProcessorFeature: ProcessorFeatureSchema, String: StringSchema, Tag: TagSchema })
  .get('/#Action=RestoreDBInstanceFromDBSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoredbinstancefromdbsnapshotModel.GET_RestoreDBInstanceFromDBSnapshotQuery,
    headers: ActionRestoredbinstancefromdbsnapshotModel.GET_RestoreDBInstanceFromDBSnapshotHeaders,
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
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a new DB instance from a DB snapshot. The target database is created from the source database restore point with most of the source's original configuration, including the default security group and DB parameter group. By default, the new DB instance is created as a Single-AZ deployment, except when the instance is a SQL Server instance that has an option group associated with mirroring. In this case, the instance becomes a Multi-AZ deployment, not a Single-AZ deployment.</p> <p>If you want to replace your original DB instance with the new, restored DB instance, then rename your original DB instance before you call the RestoreDBInstanceFromDBSnapshot action. RDS doesn't allow two DB instances with the same name. After you have renamed your original DB instance with a different identifier, then you can pass the original name of the DB instance as the DBInstanceIdentifier in the call to the RestoreDBInstanceFromDBSnapshot action. The result is that you replace the original DB instance with the DB instance created from the snapshot.</p> <p>If you are restoring from a shared manual DB snapshot, the <code>DBSnapshotIdentifier</code> must be the ARN of the shared DB snapshot.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterFromSnapshot</code>.</p> </note>",
      operationId: 'GET_RestoreDBInstanceFromDBSnapshot',
    },
  })
  .post('/#Action=RestoreDBInstanceFromDBSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoredbinstancefromdbsnapshotModel.POST_RestoreDBInstanceFromDBSnapshotQuery,
    headers: ActionRestoredbinstancefromdbsnapshotModel.POST_RestoreDBInstanceFromDBSnapshotHeaders,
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
    },
    detail: {
      tags: [],
      description:
        "<p>Creates a new DB instance from a DB snapshot. The target database is created from the source database restore point with most of the source's original configuration, including the default security group and DB parameter group. By default, the new DB instance is created as a Single-AZ deployment, except when the instance is a SQL Server instance that has an option group associated with mirroring. In this case, the instance becomes a Multi-AZ deployment, not a Single-AZ deployment.</p> <p>If you want to replace your original DB instance with the new, restored DB instance, then rename your original DB instance before you call the RestoreDBInstanceFromDBSnapshot action. RDS doesn't allow two DB instances with the same name. After you have renamed your original DB instance with a different identifier, then you can pass the original name of the DB instance as the DBInstanceIdentifier in the call to the RestoreDBInstanceFromDBSnapshot action. The result is that you replace the original DB instance with the DB instance created from the snapshot.</p> <p>If you are restoring from a shared manual DB snapshot, the <code>DBSnapshotIdentifier</code> must be the ARN of the shared DB snapshot.</p> <note> <p>This command doesn't apply to Aurora MySQL and Aurora PostgreSQL. For Aurora, use <code>RestoreDBClusterFromSnapshot</code>.</p> </note>",
      operationId: 'POST_RestoreDBInstanceFromDBSnapshot',
    },
  })
