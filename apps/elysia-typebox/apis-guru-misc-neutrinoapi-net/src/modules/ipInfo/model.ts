import { t, type UnwrapSchema } from 'elysia'

export const IpInfoModel = {
  IPInfoQuery: t.Object({
    ip: t.String(),
    'reverse-lookup': t.Optional(t.Boolean({ default: false })),
  }),
} as const

export type IpInfoModel = { [k in keyof typeof IpInfoModel]: UnwrapSchema<(typeof IpInfoModel)[k]> }
