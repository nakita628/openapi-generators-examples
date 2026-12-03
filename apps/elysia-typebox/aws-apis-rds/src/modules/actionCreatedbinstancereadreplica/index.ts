import { Elysia, t } from 'elysia'
import { ProcessorFeatureSchema, StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatedbinstancereadreplicaModel } from './model'

export const actionCreatedbinstancereadreplica = new Elysia()
  .model({ ProcessorFeature: ProcessorFeatureSchema, String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateDBInstanceReadReplica', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbinstancereadreplicaModel.GET_CreateDBInstanceReadReplicaQuery,
    headers: ActionCreatedbinstancereadreplicaModel.GET_CreateDBInstanceReadReplicaHeaders,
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
        '<p>Creates a new DB instance that acts as a read replica for an existing source DB instance or Multi-AZ DB cluster. You can create a read replica for a DB instance running MySQL, MariaDB, Oracle, PostgreSQL, or SQL Server. You can create a read replica for a Multi-AZ DB cluster running MySQL or PostgreSQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html">Working with read replicas</a> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html#multi-az-db-clusters-migrating-to-instance-with-read-replica">Migrating from a Multi-AZ DB cluster to a DB instance using a read replica</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Amazon Aurora doesn\'t support this operation. Call the <code>CreateDBInstance</code> operation to create a DB instance for an Aurora DB cluster.</p> <p>All read replica DB instances are created with backups disabled. All other attributes (including DB security groups and DB parameter groups) are inherited from the source DB instance or cluster, except as specified.</p> <important> <p>Your source DB instance or cluster must have backup retention enabled.</p> </important>',
      operationId: 'GET_CreateDBInstanceReadReplica',
    },
  })
  .post('/#Action=CreateDBInstanceReadReplica', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbinstancereadreplicaModel.POST_CreateDBInstanceReadReplicaQuery,
    headers: ActionCreatedbinstancereadreplicaModel.POST_CreateDBInstanceReadReplicaHeaders,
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
        '<p>Creates a new DB instance that acts as a read replica for an existing source DB instance or Multi-AZ DB cluster. You can create a read replica for a DB instance running MySQL, MariaDB, Oracle, PostgreSQL, or SQL Server. You can create a read replica for a Multi-AZ DB cluster running MySQL or PostgreSQL. For more information, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html">Working with read replicas</a> and <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html#multi-az-db-clusters-migrating-to-instance-with-read-replica">Migrating from a Multi-AZ DB cluster to a DB instance using a read replica</a> in the <i>Amazon RDS User Guide</i>.</p> <p>Amazon Aurora doesn\'t support this operation. Call the <code>CreateDBInstance</code> operation to create a DB instance for an Aurora DB cluster.</p> <p>All read replica DB instances are created with backups disabled. All other attributes (including DB security groups and DB parameter groups) are inherited from the source DB instance or cluster, except as specified.</p> <important> <p>Your source DB instance or cluster must have backup retention enabled.</p> </important>',
      operationId: 'POST_CreateDBInstanceReadReplica',
    },
  })
