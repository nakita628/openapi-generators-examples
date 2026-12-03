import { Elysia, t } from 'elysia'
import { ActionPromotereadreplicaModel } from './model'

export const actionPromotereadreplica = new Elysia()
  .get('/#Action=PromoteReadReplica', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPromotereadreplicaModel.GET_PromoteReadReplicaQuery,
    headers: ActionPromotereadreplicaModel.GET_PromoteReadReplicaHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Promotes a read replica DB instance to a standalone DB instance.</p> <note> <ul> <li> <p>Backup duration is a function of the amount of changes to the database since the previous backup. If you plan to promote a read replica to a standalone instance, we recommend that you enable backups and complete at least one backup prior to promotion. In addition, a read replica cannot be promoted to a standalone instance when it is in the <code>backing-up</code> status. If you have enabled backups on your read replica, configure the automated backup window so that daily backups do not interfere with read replica promotion.</p> </li> <li> <p>This command doesn't apply to Aurora MySQL, Aurora PostgreSQL, or RDS Custom.</p> </li> </ul> </note>",
      operationId: 'GET_PromoteReadReplica',
    },
  })
  .post('/#Action=PromoteReadReplica', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionPromotereadreplicaModel.POST_PromoteReadReplicaQuery,
    headers: ActionPromotereadreplicaModel.POST_PromoteReadReplicaHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description:
        "<p>Promotes a read replica DB instance to a standalone DB instance.</p> <note> <ul> <li> <p>Backup duration is a function of the amount of changes to the database since the previous backup. If you plan to promote a read replica to a standalone instance, we recommend that you enable backups and complete at least one backup prior to promotion. In addition, a read replica cannot be promoted to a standalone instance when it is in the <code>backing-up</code> status. If you have enabled backups on your read replica, configure the automated backup window so that daily backups do not interfere with read replica promotion.</p> </li> <li> <p>This command doesn't apply to Aurora MySQL, Aurora PostgreSQL, or RDS Custom.</p> </li> </ul> </note>",
      operationId: 'POST_PromoteReadReplica',
    },
  })
