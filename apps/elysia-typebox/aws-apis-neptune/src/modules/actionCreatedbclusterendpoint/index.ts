import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatedbclusterendpointModel } from './model'

export const actionCreatedbclusterendpoint = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateDBClusterEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbclusterendpointModel.GET_CreateDBClusterEndpointQuery,
    headers: ActionCreatedbclusterendpointModel.GET_CreateDBClusterEndpointHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
      operationId: 'GET_CreateDBClusterEndpoint',
    },
  })
  .post('/#Action=CreateDBClusterEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbclusterendpointModel.POST_CreateDBClusterEndpointQuery,
    headers: ActionCreatedbclusterendpointModel.POST_CreateDBClusterEndpointHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
    },
    detail: {
      tags: [],
      description:
        'Creates a new custom endpoint and associates it with an Amazon Neptune DB cluster.',
      operationId: 'POST_CreateDBClusterEndpoint',
    },
  })
