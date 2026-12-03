import { t, type UnwrapSchema } from 'elysia'

export const ConnectModel = {
  getConnectQuery: t.Object({
    client_id: t.String(),
    redirect_uri: t.String(),
    response_type: t.UnionEnum(['code', 'token', 'code_and_token'], { default: undefined }),
    scope: t.String(),
    state: t.Optional(t.String()),
  }),
} as const

export type ConnectModel = {
  [k in keyof typeof ConnectModel]: UnwrapSchema<(typeof ConnectModel)[k]>
}
