import { t, type UnwrapSchema } from 'elysia'

export const Erc20Model = {
  getErc20ByAddressParams: t.Object({ address: t.String() }),
  postErc20ByAddressParams: t.Object({ address: t.String() }),
  optionsErc20ByAddressParams: t.Object({ address: t.String() }),
} as const

export type Erc20Model = { [k in keyof typeof Erc20Model]: UnwrapSchema<(typeof Erc20Model)[k]> }
