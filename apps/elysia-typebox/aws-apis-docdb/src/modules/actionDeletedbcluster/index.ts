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
        "<p>Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.</p> <p/>",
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
        "<p>Deletes a previously provisioned cluster. When you delete a cluster, all automated backups for that cluster are deleted and can't be recovered. Manual DB cluster snapshots of the specified cluster are not deleted.</p> <p/>",
      operationId: 'POST_DeleteDBCluster',
    },
  })
