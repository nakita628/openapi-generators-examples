import { t, type UnwrapSchema } from 'elysia'

export const PingModel = {
  XPingParams: t.Object({
    format: t.UnionEnum(['XML', 'JSON'], { default: 'XML' }),
    seconds: t.String(),
  }),
  XPingResponse200: t.Unknown(),
} as const

export type PingModel = { [k in keyof typeof PingModel]: UnwrapSchema<(typeof PingModel)[k]> }
