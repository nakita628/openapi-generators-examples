import { t, type UnwrapSchema } from 'elysia'

export const StatusModel = {
  getServiceAuthenticatorStatusParams: t.Object({
    authenticator: t.String(),
    service_id: t.String({ pattern: '^[^ :]+$' }),
    account: t.String(),
  }),
  getServiceAuthenticatorStatusHeaders: t.Object({
    'x-request-id': t.Optional(t.String({ pattern: '^[a-zA-Z0-9-]{1,255}$' })),
  }),
  getServiceAuthenticatorStatusResponse500: t.Unknown(),
} as const

export type StatusModel = { [k in keyof typeof StatusModel]: UnwrapSchema<(typeof StatusModel)[k]> }
