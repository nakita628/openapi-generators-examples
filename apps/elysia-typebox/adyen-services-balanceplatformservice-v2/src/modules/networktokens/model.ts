import { t, type UnwrapSchema } from 'elysia'

export const NetworktokensModel = {
  getNetworkTokensNetworkTokenIdParams: t.Object({ networkTokenId: t.String() }),
  patchNetworkTokensNetworkTokenIdParams: t.Object({ networkTokenId: t.String() }),
} as const

export type NetworktokensModel = {
  [k in keyof typeof NetworktokensModel]: UnwrapSchema<(typeof NetworktokensModel)[k]>
}
