import { t, type UnwrapSchema } from 'elysia'

export const AuthorizeModel = {
  get_authorizeQuery: t.Object({
    response_type: t.Literal('code'),
    client_id: t.String(),
    redirect_uri: t.Optional(t.String({ format: 'url' })),
    state: t.Optional(t.String()),
    scope: t.Optional(t.String()),
  }),
} as const

export type AuthorizeModel = {
  [k in keyof typeof AuthorizeModel]: UnwrapSchema<(typeof AuthorizeModel)[k]>
}
