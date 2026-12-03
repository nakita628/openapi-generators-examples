import { t, type UnwrapSchema } from 'elysia'

export const PartyModel = {
  getPartyHeaders: t.Object({
    'x-fapi-auth-date': t.Optional(t.String()),
    'x-fapi-customer-ip-address': t.Optional(t.String()),
    'x-fapi-interaction-id': t.Optional(t.String()),
    'x-customer-user-agent': t.Optional(t.String()),
    'sandbox-id': t.String(),
  }),
} as const

export type PartyModel = { [k in keyof typeof PartyModel]: UnwrapSchema<(typeof PartyModel)[k]> }
