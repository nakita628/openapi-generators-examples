import { Elysia, t } from 'elysia'
import { ActionModifyauthenticationprofileModel } from './model'

export const actionModifyauthenticationprofile = new Elysia()
  .get('/#Action=ModifyAuthenticationProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyauthenticationprofileModel.GET_ModifyAuthenticationProfileQuery,
    headers: ActionModifyauthenticationprofileModel.GET_ModifyAuthenticationProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies an authentication profile.',
      operationId: 'GET_ModifyAuthenticationProfile',
    },
  })
  .post('/#Action=ModifyAuthenticationProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifyauthenticationprofileModel.POST_ModifyAuthenticationProfileQuery,
    headers: ActionModifyauthenticationprofileModel.POST_ModifyAuthenticationProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Modifies an authentication profile.',
      operationId: 'POST_ModifyAuthenticationProfile',
    },
  })
