import { Elysia, t } from 'elysia'
import { ActionCreateendpointaccessModel } from './model'

export const actionCreateendpointaccess = new Elysia()
  .get('/#Action=CreateEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateendpointaccessModel.GET_CreateEndpointAccessQuery,
    headers: ActionCreateendpointaccessModel.GET_CreateEndpointAccessHeaders,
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
    },
    detail: {
      tags: [],
      description: 'Creates a Redshift-managed VPC endpoint.',
      operationId: 'GET_CreateEndpointAccess',
    },
  })
  .post('/#Action=CreateEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateendpointaccessModel.POST_CreateEndpointAccessQuery,
    headers: ActionCreateendpointaccessModel.POST_CreateEndpointAccessHeaders,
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
    },
    detail: {
      tags: [],
      description: 'Creates a Redshift-managed VPC endpoint.',
      operationId: 'POST_CreateEndpointAccess',
    },
  })
