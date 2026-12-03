import { t, type UnwrapSchema } from 'elysia'

export const IpBlocklistModel = {
  IPBlocklistQuery: t.Object({
    ip: t.String(),
    'vpn-lookup': t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type IpBlocklistModel = {
  [k in keyof typeof IpBlocklistModel]: UnwrapSchema<(typeof IpBlocklistModel)[k]>
}
