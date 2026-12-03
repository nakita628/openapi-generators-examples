import { Elysia, t } from 'elysia'
import { OidcModel } from './model'

export const oidc = new Elysia()
  .get('/Oidc/login', ({ query }) => { throw new Error('Not implemented') }, {
    query: OidcModel.getOidcLoginQuery,
    response: { 200: t.Void() },
    detail: { tags: ['Oidc'], operationId: 'getOidcLogin' },
  })
  .get('/Oidc/logout', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: { tags: ['Oidc'], operationId: 'getOidcLogout' },
  })
