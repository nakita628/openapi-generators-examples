import { Elysia, t } from 'elysia'
import { ActionDeleteidentityModel } from './model'

export const actionDeleteidentity = new Elysia()
  .get('/#Action=DeleteIdentity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteidentityModel.GET_DeleteIdentityQuery,
    headers: ActionDeleteidentityModel.GET_DeleteIdentityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified identity (an email address or a domain) from the list of verified identities.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'GET_DeleteIdentity',
    },
  })
  .post('/#Action=DeleteIdentity', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteidentityModel.POST_DeleteIdentityQuery,
    headers: ActionDeleteidentityModel.POST_DeleteIdentityHeaders,
    response: { 200: t.Void() },
    detail: {
      tags: [],
      description:
        '<p>Deletes the specified identity (an email address or a domain) from the list of verified identities.</p> <p>You can execute this operation no more than once per second.</p>',
      operationId: 'POST_DeleteIdentity',
    },
  })
