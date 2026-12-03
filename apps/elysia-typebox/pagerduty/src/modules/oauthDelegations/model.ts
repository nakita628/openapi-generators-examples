import { t, type UnwrapSchema } from 'elysia'

export const OauthDelegationsModel = {
  deleteOauthDelegationsQuery: t.Object({
    user_id: t.String(),
    type: t.UnionEnum(['mobile', 'web'], { default: undefined }),
  }),
  deleteOauthDelegationsHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  deleteOauthDelegationsResponse200: t.Object({ status: t.Optional(t.String({ example: 'ok' })) }),
  deleteOauthDelegationsResponse400: t.Unknown(),
  deleteOauthDelegationsResponse401: t.Unknown(),
  deleteOauthDelegationsResponse403: t.Unknown(),
  deleteOauthDelegationsResponse429: t.Unknown(),
  getOauthDelegationsRevocationRequestsStatusQuery: t.Object({
    requested_at_end: t.Optional(t.Date()),
  }),
  getOauthDelegationsRevocationRequestsStatusHeaders: t.Object({
    accept: t.String({ default: 'application/vnd.pagerduty+json;version=2' }),
    'content-type': t.Literal('application/json', { default: 'application/json' }),
  }),
  getOauthDelegationsRevocationRequestsStatusResponse400: t.Unknown(),
  getOauthDelegationsRevocationRequestsStatusResponse401: t.Unknown(),
  getOauthDelegationsRevocationRequestsStatusResponse403: t.Unknown(),
  getOauthDelegationsRevocationRequestsStatusResponse404: t.Unknown(),
  getOauthDelegationsRevocationRequestsStatusResponse429: t.Unknown(),
} as const

export type OauthDelegationsModel = {
  [k in keyof typeof OauthDelegationsModel]: UnwrapSchema<(typeof OauthDelegationsModel)[k]>
}
