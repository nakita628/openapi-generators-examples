import { t, type UnwrapSchema } from 'elysia'

export const SetupModel = {
  postSetupHeaders: t.Object({
    'xero-tenant-id': t.String(),
    'idempotency-key': t.Optional(t.String()),
  }),
} as const

export type SetupModel = { [k in keyof typeof SetupModel]: UnwrapSchema<(typeof SetupModel)[k]> }
