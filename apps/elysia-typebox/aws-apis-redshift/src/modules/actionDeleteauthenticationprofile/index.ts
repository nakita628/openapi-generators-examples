import { Elysia, t } from 'elysia'
import { ActionDeleteauthenticationprofileModel } from './model'

export const actionDeleteauthenticationprofile = new Elysia()
  .get('/#Action=DeleteAuthenticationProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteauthenticationprofileModel.GET_DeleteAuthenticationProfileQuery,
    headers: ActionDeleteauthenticationprofileModel.GET_DeleteAuthenticationProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes an authentication profile.',
      operationId: 'GET_DeleteAuthenticationProfile',
    },
  })
  .post('/#Action=DeleteAuthenticationProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionDeleteauthenticationprofileModel.POST_DeleteAuthenticationProfileQuery,
    headers: ActionDeleteauthenticationprofileModel.POST_DeleteAuthenticationProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void() },
    detail: {
      tags: [],
      description: 'Deletes an authentication profile.',
      operationId: 'POST_DeleteAuthenticationProfile',
    },
  })
