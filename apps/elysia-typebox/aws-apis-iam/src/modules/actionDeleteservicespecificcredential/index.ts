import { Elysia, t } from 'elysia'
import { ActionDeleteservicespecificcredentialModel } from './model'

export const actionDeleteservicespecificcredential = new Elysia()
  .get('/#Action=DeleteServiceSpecificCredential', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteservicespecificcredentialModel.GET_DeleteServiceSpecificCredentialQuery,
    headers: ActionDeleteservicespecificcredentialModel.GET_DeleteServiceSpecificCredentialHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified service-specific credential.',
      operationId: 'GET_DeleteServiceSpecificCredential',
    },
  })
  .post('/#Action=DeleteServiceSpecificCredential', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteservicespecificcredentialModel.POST_DeleteServiceSpecificCredentialQuery,
    headers: ActionDeleteservicespecificcredentialModel.POST_DeleteServiceSpecificCredentialHeaders,
    response: { 200: t.Void(), 480: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes the specified service-specific credential.',
      operationId: 'POST_DeleteServiceSpecificCredential',
    },
  })
