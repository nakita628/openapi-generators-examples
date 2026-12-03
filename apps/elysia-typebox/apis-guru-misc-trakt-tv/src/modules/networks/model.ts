import { t, type UnwrapSchema } from 'elysia'

export const NetworksModel = {
  GetNetworksHeaders: t.Object({
    'trakt-api-version': t.Optional(t.String()),
    'trakt-api-key': t.Optional(t.String()),
  }),
} as const

export type NetworksModel = {
  [k in keyof typeof NetworksModel]: UnwrapSchema<(typeof NetworksModel)[k]>
}
