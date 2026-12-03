import { Elysia, t } from 'elysia'
import { ActionResetservicespecificcredentialModel } from './model'

export const actionResetservicespecificcredential = new Elysia()
  .get('/#Action=ResetServiceSpecificCredential', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetservicespecificcredentialModel.GET_ResetServiceSpecificCredentialQuery,
    headers: ActionResetservicespecificcredentialModel.GET_ResetServiceSpecificCredentialHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user.',
      operationId: 'GET_ResetServiceSpecificCredential',
    },
  })
  .post('/#Action=ResetServiceSpecificCredential', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionResetservicespecificcredentialModel.POST_ResetServiceSpecificCredentialQuery,
    headers: ActionResetservicespecificcredentialModel.POST_ResetServiceSpecificCredentialHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description:
        'Resets the password for a service-specific credential. The new password is Amazon Web Services generated and cryptographically strong. It cannot be configured by the user. Resetting the password immediately invalidates the previous password associated with this user.',
      operationId: 'POST_ResetServiceSpecificCredential',
    },
  })
