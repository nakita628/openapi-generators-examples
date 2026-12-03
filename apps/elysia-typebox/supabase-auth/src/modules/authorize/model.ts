import { t, type UnwrapSchema } from 'elysia'

export const AuthorizeModel = {
  getAuthorizeQuery: t.Object({
    provider: t.String({ pattern: '^[a-zA-Z0-9]+$' }),
    scopes: t.String({ pattern: '[^ ]+( +[^ ]+)*' }),
    invite_token: t.Optional(t.String()),
    redirect_to: t.Optional(t.String({ format: 'uri' })),
    code_challenge_method: t.Optional(t.UnionEnum(['plain', 's256'], { default: undefined })),
  }),
} as const

export type AuthorizeModel = {
  [k in keyof typeof AuthorizeModel]: UnwrapSchema<(typeof AuthorizeModel)[k]>
}
