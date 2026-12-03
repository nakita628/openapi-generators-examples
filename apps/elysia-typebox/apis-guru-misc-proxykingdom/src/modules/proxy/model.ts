import { t, type UnwrapSchema } from 'elysia'

export const ProxyModel = {
  getProxyQuery: t.Object({
    Token: t.Optional(t.String()),
    Address: t.Optional(t.String()),
    Port: t.Optional(t.String()),
    Protocol: t.Optional(t.String()),
    AccessType: t.Optional(t.String()),
    ResponseTime: t.Optional(t.String()),
    IsSsl: t.Optional(t.String()),
    Uptime: t.Optional(t.String()),
    Country: t.Optional(t.String()),
    Continent: t.Optional(t.String()),
    Timezone: t.Optional(t.String()),
    LastTested: t.Optional(t.String()),
  }),
  getProxyHeaders: t.Object({
    correlation_id: t.String({ default: 'd85ab6a3-51a9-4359-b9d3-41f5dffb366e' }),
  }),
} as const

export type ProxyModel = { [k in keyof typeof ProxyModel]: UnwrapSchema<(typeof ProxyModel)[k]> }
