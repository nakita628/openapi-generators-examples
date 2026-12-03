import { Elysia, t } from 'elysia'
import { StringSchema, TagSchema } from '../../components/schemas'
import { ActionCreatedbproxyendpointModel } from './model'

export const actionCreatedbproxyendpoint = new Elysia()
  .model({ String: StringSchema, Tag: TagSchema })
  .get('/#Action=CreateDBProxyEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbproxyendpointModel.GET_CreateDBProxyEndpointQuery,
    headers: ActionCreatedbproxyendpointModel.GET_CreateDBProxyEndpointHeaders,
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
        "Creates a <code>DBProxyEndpoint</code>. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC.",
      operationId: 'GET_CreateDBProxyEndpoint',
    },
  })
  .post('/#Action=CreateDBProxyEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbproxyendpointModel.POST_CreateDBProxyEndpointQuery,
    headers: ActionCreatedbproxyendpointModel.POST_CreateDBProxyEndpointHeaders,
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
        "Creates a <code>DBProxyEndpoint</code>. Only applies to proxies that are associated with Aurora DB clusters. You can use DB proxy endpoints to specify read/write or read-only access to the DB cluster. You can also use DB proxy endpoints to access a DB proxy through a different VPC than the proxy's default VPC.",
      operationId: 'POST_CreateDBProxyEndpoint',
    },
  })
