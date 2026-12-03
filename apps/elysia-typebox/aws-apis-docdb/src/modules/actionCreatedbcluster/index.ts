import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatedbclusterModel } from './model'

export const actionCreatedbcluster = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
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
      description: 'Creates a new Amazon DocumentDB cluster.',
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
      description: 'Creates a new Amazon DocumentDB cluster.',
      operationId: 'POST_CreateDBCluster',
    },
  })
