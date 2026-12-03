import { t, type UnwrapSchema } from 'elysia'

export const NetworkModel = {
  getNetworkByNetworkIdParams: t.Object({ networkId: t.Number({ example: 1 }) }),
} as const

export type NetworkModel = {
  [k in keyof typeof NetworkModel]: UnwrapSchema<(typeof NetworkModel)[k]>
}
