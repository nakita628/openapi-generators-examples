import { Elysia, t } from 'elysia'
import {
  BooleanOptionalSchema,
  DoubleOptionalSchema,
  IntegerOptionalSchema,
  StringSchema,
  TagSchema,
} from '../../components/schemas'
import { ActionRestoredbclusterfromsnapshotModel } from './model'

export const actionRestoredbclusterfromsnapshot = new Elysia()
  .model({
    BooleanOptional: BooleanOptionalSchema,
    DoubleOptional: DoubleOptionalSchema,
    IntegerOptional: IntegerOptionalSchema,
    String: StringSchema,
    Tag: TagSchema,
  })
  .get('/#Action=RestoreDBClusterFromSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoredbclusterfromsnapshotModel.GET_RestoreDBClusterFromSnapshotQuery,
    headers: ActionRestoredbclusterfromsnapshotModel.GET_RestoreDBClusterFromSnapshotHeaders,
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
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The target DB cluster is created from the source snapshot with a default configuration. If you don\'t specify a security group, the new DB cluster is associated with the default security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterFromSnapshot</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      operationId: 'GET_RestoreDBClusterFromSnapshot',
    },
  })
  .post('/#Action=RestoreDBClusterFromSnapshot', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRestoredbclusterfromsnapshotModel.POST_RestoreDBClusterFromSnapshotQuery,
    headers: ActionRestoredbclusterfromsnapshotModel.POST_RestoreDBClusterFromSnapshotHeaders,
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
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>The target DB cluster is created from the source snapshot with a default configuration. If you don\'t specify a security group, the new DB cluster is associated with the default security group.</p> <note> <p>This action only restores the DB cluster, not the DB instances for that DB cluster. You must invoke the <code>CreateDBInstance</code> action to create DB instances for the restored DB cluster, specifying the identifier of the restored DB cluster in <code>DBClusterIdentifier</code>. You can create DB instances only after the <code>RestoreDBClusterFromSnapshot</code> action has completed and the DB cluster is available.</p> </note> <p>For more information on Amazon Aurora DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/CHAP_AuroraOverview.html"> What is Amazon Aurora?</a> in the <i>Amazon Aurora User Guide</i>.</p> <p>For more information on Multi-AZ DB clusters, see <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html"> Multi-AZ DB cluster deployments</a> in the <i>Amazon RDS User Guide.</i> </p>',
      operationId: 'POST_RestoreDBClusterFromSnapshot',
    },
  })
