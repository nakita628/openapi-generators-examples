import { t, type UnwrapSchema } from 'elysia'

export const PeersModel = {
  getPeersListQuery: t.Object({
    unreachable: t.Optional(t.Boolean({ default: false })),
    closedApi: t.Optional(t.Boolean({ default: false })),
    limit: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 50 }),
    ),
  }),
} as const

export type PeersModel = { [k in keyof typeof PeersModel]: UnwrapSchema<(typeof PeersModel)[k]> }
