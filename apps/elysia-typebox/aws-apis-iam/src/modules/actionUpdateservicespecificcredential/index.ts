import { Elysia, t } from 'elysia'
import { ActionUpdateservicespecificcredentialModel } from './model'

export const actionUpdateservicespecificcredential = new Elysia()
  .get('/#Action=UpdateServiceSpecificCredential', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateservicespecificcredentialModel.GET_UpdateServiceSpecificCredentialQuery,
    headers: ActionUpdateservicespecificcredentialModel.GET_UpdateServiceSpecificCredentialHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "Sets the status of a service-specific credential to <code>Active</code> or <code>Inactive</code>. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow.",
      operationId: 'GET_UpdateServiceSpecificCredential',
    },
  })
  .post('/#Action=UpdateServiceSpecificCredential', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionUpdateservicespecificcredentialModel.POST_UpdateServiceSpecificCredentialQuery,
    headers: ActionUpdateservicespecificcredentialModel.POST_UpdateServiceSpecificCredentialHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        "Sets the status of a service-specific credential to <code>Active</code> or <code>Inactive</code>. Service-specific credentials that are inactive cannot be used for authentication to the service. This operation can be used to disable a user's service-specific credential as part of a credential rotation work flow.",
      operationId: 'POST_UpdateServiceSpecificCredential',
    },
  })
