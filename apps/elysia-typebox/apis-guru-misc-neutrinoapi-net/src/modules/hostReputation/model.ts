import { t, type UnwrapSchema } from 'elysia'

export const HostReputationModel = {
  HostReputationQuery: t.Object({
    host: t.String(),
    'list-rating': t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 3 }),
    ),
    zones: t.Optional(t.String()),
  }),
} as const

export type HostReputationModel = {
  [k in keyof typeof HostReputationModel]: UnwrapSchema<(typeof HostReputationModel)[k]>
}
