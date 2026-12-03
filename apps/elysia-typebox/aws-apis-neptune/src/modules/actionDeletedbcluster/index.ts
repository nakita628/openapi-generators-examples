import { Elysia, t } from 'elysia'
import { ActionDeletedbclusterModel } from './model'

export const actionDeletedbcluster = new Elysia()
  .get('/#Action=DeleteDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclusterModel.GET_DeleteDBClusterQuery,
    headers: ActionDeletedbclusterModel.GET_DeleteDBClusterHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>Note that the DB Cluster cannot be deleted if deletion protection is enabled. To delete it, you must first set its <code>DeletionProtection</code> field to <code>False</code>.</p>",
      operationId: 'GET_DeleteDBCluster',
    },
  })
  .post('/#Action=DeleteDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeletedbclusterModel.POST_DeleteDBClusterQuery,
    headers: ActionDeletedbclusterModel.POST_DeleteDBClusterHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
    },
    detail: {
      tags: [],
      description:
        "<p>The DeleteDBCluster action deletes a previously provisioned DB cluster. When you delete a DB cluster, all automated backups for that DB cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified DB cluster are not deleted.</p> <p>Note that the DB Cluster cannot be deleted if deletion protection is enabled. To delete it, you must first set its <code>DeletionProtection</code> field to <code>False</code>.</p>",
      operationId: 'POST_DeleteDBCluster',
    },
  })
