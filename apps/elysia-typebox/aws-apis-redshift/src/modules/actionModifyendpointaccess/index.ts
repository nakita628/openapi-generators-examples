import { Elysia, t } from 'elysia'
import { ActionModifyendpointaccessModel } from './model'

export const actionModifyendpointaccess = new Elysia()
  .get('/#Action=ModifyEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyendpointaccessModel.GET_ModifyEndpointAccessQuery,
    headers: ActionModifyendpointaccessModel.GET_ModifyEndpointAccessHeaders,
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
      description: 'Modifies a Redshift-managed VPC endpoint.',
      operationId: 'GET_ModifyEndpointAccess',
    },
  })
  .post('/#Action=ModifyEndpointAccess', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyendpointaccessModel.POST_ModifyEndpointAccessQuery,
    headers: ActionModifyendpointaccessModel.POST_ModifyEndpointAccessHeaders,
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
      description: 'Modifies a Redshift-managed VPC endpoint.',
      operationId: 'POST_ModifyEndpointAccess',
    },
  })
