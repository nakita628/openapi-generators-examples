import { t, type UnwrapSchema } from 'elysia'

export const AuthorizationsModel = {
  GetAuthorizationsQuery: t.Object({
    userID: t.Optional(t.String()),
    user: t.Optional(t.String()),
    orgID: t.Optional(t.String()),
    org: t.Optional(t.String()),
  }),
  GetAuthorizationsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PostAuthorizationsHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  GetAuthorizationsIDParams: t.Object({ authID: t.String() }),
  GetAuthorizationsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  DeleteAuthorizationsIDParams: t.Object({ authID: t.String() }),
  DeleteAuthorizationsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
  PatchAuthorizationsIDParams: t.Object({ authID: t.String() }),
  PatchAuthorizationsIDHeaders: t.Object({ 'zap-trace-span': t.Optional(t.String()) }),
} as const

export type AuthorizationsModel = {
  [k in keyof typeof AuthorizationsModel]: UnwrapSchema<(typeof AuthorizationsModel)[k]>
}
