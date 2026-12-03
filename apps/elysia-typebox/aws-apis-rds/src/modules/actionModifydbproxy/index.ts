import { Elysia, t } from 'elysia'
import {
  AuthSchemeSchema,
  ClientPasswordAuthTypeSchema,
  IAMAuthModeSchema,
  StringSchema,
  UserAuthConfigSchema,
} from '../../components/schemas'
import { ActionModifydbproxyModel } from './model'

export const actionModifydbproxy = new Elysia()
  .model({
    AuthScheme: AuthSchemeSchema,
    ClientPasswordAuthType: ClientPasswordAuthTypeSchema,
    IAMAuthMode: IAMAuthModeSchema,
    String: StringSchema,
    UserAuthConfig: UserAuthConfigSchema,
  })
  .get('/#Action=ModifyDBProxy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbproxyModel.GET_ModifyDBProxyQuery,
    headers: ActionModifydbproxyModel.GET_ModifyDBProxyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Changes the settings for an existing DB proxy.',
      operationId: 'GET_ModifyDBProxy',
    },
  })
  .post('/#Action=ModifyDBProxy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionModifydbproxyModel.POST_ModifyDBProxyQuery,
    headers: ActionModifydbproxyModel.POST_ModifyDBProxyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: {
      tags: [],
      description: 'Changes the settings for an existing DB proxy.',
      operationId: 'POST_ModifyDBProxy',
    },
  })
