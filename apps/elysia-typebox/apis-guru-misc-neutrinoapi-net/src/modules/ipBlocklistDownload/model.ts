import { t, type UnwrapSchema } from 'elysia'

export const IpBlocklistDownloadModel = {
  IPBlocklistDownloadQuery: t.Object({
    format: t.Optional(t.String({ default: 'csv' })),
    'include-vpn': t.Optional(t.Boolean({ default: false })),
    cidr: t.Optional(t.Boolean({ default: false })),
    ip6: t.Optional(t.Boolean({ default: false })),
  }),
  IPBlocklistDownloadResponse200: t.File({ default: '' }),
} as const

export type IpBlocklistDownloadModel = {
  [k in keyof typeof IpBlocklistDownloadModel]: UnwrapSchema<(typeof IpBlocklistDownloadModel)[k]>
}
