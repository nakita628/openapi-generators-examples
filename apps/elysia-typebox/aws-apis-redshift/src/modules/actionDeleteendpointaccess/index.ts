import { Elysia, t } from 'elysia'
import { ActionDeleteendpointaccessModel } from './model'

export const actionDeleteendpointaccess = new Elysia()
  .get('/#Action=DeleteEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteendpointaccessModel.GET_DeleteEndpointAccessQuery,
    headers: ActionDeleteendpointaccessModel.GET_DeleteEndpointAccessHeaders,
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
      description: 'Deletes a Redshift-managed VPC endpoint.',
      operationId: 'GET_DeleteEndpointAccess',
    },
  })
  .post('/#Action=DeleteEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteendpointaccessModel.POST_DeleteEndpointAccessQuery,
    headers: ActionDeleteendpointaccessModel.POST_DeleteEndpointAccessHeaders,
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
      description: 'Deletes a Redshift-managed VPC endpoint.',
      operationId: 'POST_DeleteEndpointAccess',
    },
  })
