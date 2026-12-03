import { Elysia, t } from 'elysia'
import {
  AuthSchemeSchema,
  ClientPasswordAuthTypeSchema,
  IAMAuthModeSchema,
  StringSchema,
  TagSchema,
  UserAuthConfigSchema,
} from '../../components/schemas'
import { ActionCreatedbproxyModel } from './model'

export const actionCreatedbproxy = new Elysia()
  .model({
    AuthScheme: AuthSchemeSchema,
    ClientPasswordAuthType: ClientPasswordAuthTypeSchema,
    IAMAuthMode: IAMAuthModeSchema,
    String: StringSchema,
    Tag: TagSchema,
    UserAuthConfig: UserAuthConfigSchema,
  })
  .get('/#Action=CreateDBProxy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbproxyModel.GET_CreateDBProxyQuery,
    headers: ActionCreatedbproxyModel.GET_CreateDBProxyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: { tags: [], description: 'Creates a new DB proxy.', operationId: 'GET_CreateDBProxy' },
  })
  .post('/#Action=CreateDBProxy', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: ActionCreatedbproxyModel.POST_CreateDBProxyQuery,
    headers: ActionCreatedbproxyModel.POST_CreateDBProxyHeaders,
    response: { 200: t.Void(), 480: t.Void(), 481: t.Void(), 482: t.Void() },
    detail: { tags: [], description: 'Creates a new DB proxy.', operationId: 'POST_CreateDBProxy' },
  })
