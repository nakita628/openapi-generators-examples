import { Elysia, t } from 'elysia'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../../components/schemas'
import { ActionRestoredbclusterfromsnapshotModel } from './model'

export const actionRestoredbclusterfromsnapshot = new Elysia()
  .model({ DoubleOptional: DoubleOptionalSchema, String: StringSchema, Tag: TagSchema })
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
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>If a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.</p>',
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
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new DB cluster from a DB snapshot or DB cluster snapshot.</p> <p>If a DB snapshot is specified, the target DB cluster is created from the source DB snapshot with a default configuration and default security group.</p> <p>If a DB cluster snapshot is specified, the target DB cluster is created from the source DB cluster restore point with the same configuration as the original source DB cluster, except that the new DB cluster is created with the default security group.</p>',
      operationId: 'POST_RestoreDBClusterFromSnapshot',
    },
  })
