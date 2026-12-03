import { t, type UnwrapSchema } from 'elysia'

export const TunnelauthModel = {
  getTunnelauthQuery: t.Object({
    id: t.Optional(t.String()),
    cluster: t.Optional(t.String()),
    name: t.Optional(t.String()),
    port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    pb: t.Optional(t.String()),
  }),
  postTunnelauthQuery: t.Object({
    op: t.Optional(t.String()),
    id: t.Optional(t.String()),
    cluster: t.Optional(t.String()),
    name: t.Optional(t.String()),
    port: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  }),
} as const

export type TunnelauthModel = {
  [k in keyof typeof TunnelauthModel]: UnwrapSchema<(typeof TunnelauthModel)[k]>
}
