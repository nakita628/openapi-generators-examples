import { Elysia, t } from 'elysia'
import { ActionRevokeendpointaccessModel } from './model'

export const actionRevokeendpointaccess = new Elysia()
  .get('/#Action=RevokeEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokeendpointaccessModel.GET_RevokeEndpointAccessQuery,
    headers: ActionRevokeendpointaccessModel.GET_RevokeEndpointAccessHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Revokes access to a cluster.',
      operationId: 'GET_RevokeEndpointAccess',
    },
  })
  .post('/#Action=RevokeEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionRevokeendpointaccessModel.POST_RevokeEndpointAccessQuery,
    headers: ActionRevokeendpointaccessModel.POST_RevokeEndpointAccessHeaders,
    response: {
      200: t.Void(),
      480: t.Void(),
      481: t.Void(),
      482: t.Void(),
      483: t.Void(),
      484: t.Void(),
      485: t.Void(),
      486: t.Void(),
    },
    detail: {
      tags: [],
      description: 'Revokes access to a cluster.',
      operationId: 'POST_RevokeEndpointAccess',
    },
  })
