import { Elysia, t } from 'elysia'
import { ActionDeleteglobalreplicationgroupModel } from './model'

export const actionDeleteglobalreplicationgroup = new Elysia()
  .get('/#Action=DeleteGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteglobalreplicationgroupModel.GET_DeleteGlobalReplicationGroupQuery,
    headers: ActionDeleteglobalreplicationgroupModel.GET_DeleteGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deleting a Global datastore is a two-step process: </p> <ul> <li> <p>First, you must <a>DisassociateGlobalReplicationGroup</a> to remove the secondary clusters in the Global datastore.</p> </li> <li> <p>Once the Global datastore contains only the primary cluster, you can use the <code>DeleteGlobalReplicationGroup</code> API to delete the Global datastore while retainining the primary cluster using <code>RetainPrimaryReplicationGroup=true</code>.</p> </li> </ul> <p>Since the Global Datastore has only a primary cluster, you can delete the Global Datastore while retaining the primary by setting <code>RetainPrimaryReplicationGroup=true</code>. The primary cluster is never deleted when deleting a Global Datastore. It can only be deleted when it no longer is associated with any Global Datastore.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p>',
      operationId: 'GET_DeleteGlobalReplicationGroup',
    },
  })
  .post('/#Action=DeleteGlobalReplicationGroup', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteglobalreplicationgroupModel.POST_DeleteGlobalReplicationGroupQuery,
    headers: ActionDeleteglobalreplicationgroupModel.POST_DeleteGlobalReplicationGroupHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deleting a Global datastore is a two-step process: </p> <ul> <li> <p>First, you must <a>DisassociateGlobalReplicationGroup</a> to remove the secondary clusters in the Global datastore.</p> </li> <li> <p>Once the Global datastore contains only the primary cluster, you can use the <code>DeleteGlobalReplicationGroup</code> API to delete the Global datastore while retainining the primary cluster using <code>RetainPrimaryReplicationGroup=true</code>.</p> </li> </ul> <p>Since the Global Datastore has only a primary cluster, you can delete the Global Datastore while retaining the primary by setting <code>RetainPrimaryReplicationGroup=true</code>. The primary cluster is never deleted when deleting a Global Datastore. It can only be deleted when it no longer is associated with any Global Datastore.</p> <p>When you receive a successful response from this operation, Amazon ElastiCache immediately begins deleting the selected resources; you cannot cancel or revert this operation.</p>',
      operationId: 'POST_DeleteGlobalReplicationGroup',
    },
  })
