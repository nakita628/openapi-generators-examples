import { t, type UnwrapSchema } from 'elysia'

export const GetemailinfoModel = {
  getemailinfoQuery: t.Object({ license: t.String(), email: t.String() }),
  getemailinfoResponse200: t.Object({
    Code: t.Optional(t.String()),
    Credits: t.Optional(t.String()),
    Email: t.Optional(t.String()),
    Geolocation: t.Optional(t.String()),
    Info: t.Optional(t.String()),
    IsDisposable: t.Optional(t.String()),
    IsEducational: t.Optional(t.String()),
    IsGeneric: t.Optional(t.String()),
    IsGovernment: t.Optional(t.String()),
    IsOrganizational: t.Optional(t.String()),
    IsVulgar: t.Optional(t.String()),
    Response: t.Optional(t.String()),
  }),
} as const

export type GetemailinfoModel = {
  [k in keyof typeof GetemailinfoModel]: UnwrapSchema<(typeof GetemailinfoModel)[k]>
}
