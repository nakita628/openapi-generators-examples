import { Elysia, t } from 'elysia'
import { ActionAuthorizeendpointaccessModel } from './model'

export const actionAuthorizeendpointaccess = new Elysia()
  .get('/#Action=AuthorizeEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizeendpointaccessModel.GET_AuthorizeEndpointAccessQuery,
    headers: ActionAuthorizeendpointaccessModel.GET_AuthorizeEndpointAccessHeaders,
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
      description: 'Grants access to a cluster.',
      operationId: 'GET_AuthorizeEndpointAccess',
    },
  })
  .post('/#Action=AuthorizeEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionAuthorizeendpointaccessModel.POST_AuthorizeEndpointAccessQuery,
    headers: ActionAuthorizeendpointaccessModel.POST_AuthorizeEndpointAccessHeaders,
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
      description: 'Grants access to a cluster.',
      operationId: 'POST_AuthorizeEndpointAccess',
    },
  })
