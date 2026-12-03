import { Elysia, t } from 'elysia'
import { ActionCreateauthenticationprofileModel } from './model'

export const actionCreateauthenticationprofile = new Elysia()
  .get('/#Action=CreateAuthenticationProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateauthenticationprofileModel.GET_CreateAuthenticationProfileQuery,
    headers: ActionCreateauthenticationprofileModel.GET_CreateAuthenticationProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Creates an authentication profile with the specified parameters.',
      operationId: 'GET_CreateAuthenticationProfile',
    },
  })
  .post('/#Action=CreateAuthenticationProfile', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreateauthenticationprofileModel.POST_CreateAuthenticationProfileQuery,
    headers: ActionCreateauthenticationprofileModel.POST_CreateAuthenticationProfileHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Creates an authentication profile with the specified parameters.',
      operationId: 'POST_CreateAuthenticationProfile',
    },
  })
