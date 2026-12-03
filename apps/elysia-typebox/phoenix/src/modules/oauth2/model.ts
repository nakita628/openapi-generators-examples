import { t, type UnwrapSchema } from 'elysia'

export const Oauth2Model = {
  login_oauth2__idp_name__login_getParams: t.Object({
    idp_name: t.String({ pattern: '[a-z0-9_]+', minLength: 1, title: 'Idp Name' }),
  }),
  login_oauth2__idp_name__login_getQuery: t.Object({
    returnUrl: t.Optional(t.Union([t.String(), t.Null()], { title: 'Returnurl' })),
  }),
  login_oauth2__idp_name__login_getResponse200: t.Unknown(),
  login_oauth2__idp_name__login_postParams: t.Object({
    idp_name: t.String({ pattern: '[a-z0-9_]+', minLength: 1, title: 'Idp Name' }),
  }),
  login_oauth2__idp_name__login_postQuery: t.Object({
    returnUrl: t.Optional(t.Union([t.String(), t.Null()], { title: 'Returnurl' })),
  }),
  login_oauth2__idp_name__login_postResponse200: t.Unknown(),
  create_tokens_oauth2__idp_name__tokens_getParams: t.Object({
    idp_name: t.String({ pattern: '[a-z0-9_]+', minLength: 1, title: 'Idp Name' }),
  }),
  create_tokens_oauth2__idp_name__tokens_getQuery: t.Object({
    state: t.String({ title: 'State' }),
    code: t.Optional(t.Union([t.String(), t.Null()], { title: 'Code' })),
    error: t.Optional(t.Union([t.String(), t.Null()], { title: 'Error' })),
    error_description: t.Optional(t.Union([t.String(), t.Null()], { title: 'Error Description' })),
  }),
  create_tokens_oauth2__idp_name__tokens_getCookie: t.Cookie({
    'phoenix-oauth2-state': t.String({ title: 'Phoenix-Oauth2-State' }),
    'phoenix-oauth2-login-context': t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Phoenix-Oauth2-Login-Context' }),
    ),
    'phoenix-oauth2-nonce': t.String({ title: 'Phoenix-Oauth2-Nonce' }),
    'phoenix-oauth2-code-verifier': t.Optional(
      t.Union([t.String(), t.Null()], { title: 'Phoenix-Oauth2-Code-Verifier' }),
    ),
  }),
  create_tokens_oauth2__idp_name__tokens_getResponse200: t.Unknown(),
} as const

export type Oauth2Model = { [k in keyof typeof Oauth2Model]: UnwrapSchema<(typeof Oauth2Model)[k]> }
