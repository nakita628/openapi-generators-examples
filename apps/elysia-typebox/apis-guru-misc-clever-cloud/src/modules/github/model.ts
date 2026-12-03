import { t, type UnwrapSchema } from 'elysia'
import { ApplicationSchema, KeySchema } from '../../components/schemas'

export const GithubModel = {
  getGithubApplicationsResponse200: t.Array(ApplicationSchema),
  getGithubCallbackQuery: t.Object({
    code: t.Optional(t.String()),
    state: t.Optional(t.String()),
    error: t.Optional(t.String()),
    error_description: t.Optional(t.String()),
    error_uri: t.Optional(t.String()),
  }),
  getGithubCallbackHeaders: t.Object({ cookie: t.Optional(t.String()) }),
  getGithubKeysResponse200: t.Array(KeySchema),
  getGithubLinkQuery: t.Object({
    transactionId: t.Optional(t.String()),
    redirectUrl: t.Optional(t.String()),
  }),
  getGithubLoginQuery: t.Object({
    redirectUrl: t.Optional(t.String()),
    fromAuthorize: t.Optional(t.String()),
  }),
  postGithubRedeployHeaders: t.Object({
    'user-agent': t.Optional(t.String()),
    'x-github-event': t.Optional(t.String()),
    'x-hub-signature': t.Optional(t.String()),
  }),
  getGithubSignupQuery: t.Object({
    redirectUrl: t.Optional(t.String()),
    fromAuthorize: t.Optional(t.String()),
  }),
  postGithubSignupQuery: t.Object({
    transactionId: t.Optional(t.String()),
    name: t.Optional(t.String()),
    otherId: t.Optional(t.String()),
    otherEmail: t.Optional(t.String()),
    password: t.Optional(t.String()),
    autoLink: t.Optional(t.String()),
    terms: t.Optional(t.String()),
  }),
} as const

export type GithubModel = { [k in keyof typeof GithubModel]: UnwrapSchema<(typeof GithubModel)[k]> }
