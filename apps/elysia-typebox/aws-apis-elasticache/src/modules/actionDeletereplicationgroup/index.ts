import { Elysia, t } from 'elysia'
import { ActionDeletereplicationgroupModel } from './model'

export const actionDeletereplicationgroup = new Elysia()
  .get('/#Action=DeleteReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletereplicationgroupModel.GET_DeleteReplicationGroupQuery,
    headers: ActionDeletereplicationgroupModel.GET_DeleteReplicationGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting <code>RetainPrimaryCluster=true</code>.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'GET_DeleteReplicationGroup',
    },
  })
  .post('/#Action=DeleteReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletereplicationgroupModel.POST_DeleteReplicationGroupQuery,
    headers: ActionDeletereplicationgroupModel.POST_DeleteReplicationGroupHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description:
        '<p>Deletes an existing replication group. By default, this operation deletes the entire replication group, including the primary/primaries and all of the read replicas. If the replication group has only one primary, you can optionally delete only the read replicas, while retaining the primary by setting <code>RetainPrimaryCluster=true</code>.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p> <note> <p>This operation is valid for Redis only.</p> </note>',
      operationId: 'POST_DeleteReplicationGroup',
    },
  })
