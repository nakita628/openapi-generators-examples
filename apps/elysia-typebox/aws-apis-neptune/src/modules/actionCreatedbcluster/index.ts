import { Elysia, t } from 'elysia'
import { DoubleOptionalSchema, StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatedbclusterModel } from './model'

export const actionCreatedbcluster = new Elysia()
  .model({ DoubleOptional: DoubleOptionalSchema, String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbclusterModel.GET_CreateDBClusterQuery,
    headers: ActionCreatedbclusterModel.GET_CreateDBClusterHeaders,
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
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new Amazon Neptune DB cluster.</p> <p>You can use the <code>ReplicationSourceIdentifier</code> parameter to create the DB cluster as a Read Replica of another DB cluster or Amazon Neptune DB instance.</p> <p>Note that when you create a new cluster using <code>CreateDBCluster</code> directly, deletion protection is disabled by default (when you create a new production cluster in the console, deletion protection is enabled by default). You can only delete a DB cluster if its <code>DeletionProtection</code> field is set to <code>false</code>.</p>',
      operationId: 'GET_CreateDBCluster',
    },
  })
  .post('/#Action=CreateDBCluster', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbclusterModel.POST_CreateDBClusterQuery,
    headers: ActionCreatedbclusterModel.POST_CreateDBClusterHeaders,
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
    },
    detail: {
      tags: [],
      description:
        '<p>Creates a new Amazon Neptune DB cluster.</p> <p>You can use the <code>ReplicationSourceIdentifier</code> parameter to create the DB cluster as a Read Replica of another DB cluster or Amazon Neptune DB instance.</p> <p>Note that when you create a new cluster using <code>CreateDBCluster</code> directly, deletion protection is disabled by default (when you create a new production cluster in the console, deletion protection is enabled by default). You can only delete a DB cluster if its <code>DeletionProtection</code> field is set to <code>false</code>.</p>',
      operationId: 'POST_CreateDBCluster',
    },
  })
