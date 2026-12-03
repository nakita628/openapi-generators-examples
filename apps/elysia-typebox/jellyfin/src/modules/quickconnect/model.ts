import { t, type UnwrapSchema } from 'elysia'

export const QuickconnectModel = {
  AuthorizeQuickConnectQuery: t.Object({
    code: t.String(),
    userId: t.Optional(t.String({ format: 'uuid' })),
  }),
  AuthorizeQuickConnectResponse200: t.Boolean(),
  GetQuickConnectStateQuery: t.Object({ secret: t.String() }),
  GetQuickConnectEnabledResponse200: t.Boolean(),
} as const

export type QuickconnectModel = {
  [k in keyof typeof QuickconnectModel]: UnwrapSchema<(typeof QuickconnectModel)[k]>
}
