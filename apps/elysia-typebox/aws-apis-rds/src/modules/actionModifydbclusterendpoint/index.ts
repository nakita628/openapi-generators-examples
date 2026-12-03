import { Elysia, t } from 'elysia'
import { ActionModifydbclusterendpointModel } from './model'

export const actionModifydbclusterendpoint = new Elysia()
  .get('/#Action=ModifyDBClusterEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbclusterendpointModel.GET_ModifyDBClusterEndpointQuery,
    headers: ActionModifydbclusterendpointModel.GET_ModifyDBClusterEndpointHeaders,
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
        '<p>Modifies the properties of an endpoint in an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      operationId: 'GET_ModifyDBClusterEndpoint',
    },
  })
  .post('/#Action=ModifyDBClusterEndpoint', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbclusterendpointModel.POST_ModifyDBClusterEndpointQuery,
    headers: ActionModifydbclusterendpointModel.POST_ModifyDBClusterEndpointHeaders,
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
        '<p>Modifies the properties of an endpoint in an Amazon Aurora DB cluster.</p> <note> <p>This action only applies to Aurora DB clusters.</p> </note>',
      operationId: 'POST_ModifyDBClusterEndpoint',
    },
  })
