import { t, type UnwrapSchema } from 'elysia'

export const WalletModel = {
  getWalletAccountByIdParams: t.Object({ id: t.String() }),
  optionsWalletAccountByIdParams: t.Object({ id: t.String() }),
  postWalletAccountByIdContractParams: t.Object({ id: t.String() }),
  postWalletAccountByIdErc20Params: t.Object({ id: t.String() }),
  postWalletAccountByIdPayParams: t.Object({ id: t.String() }),
  optionsWalletAccountByIdPayParams: t.Object({ id: t.String() }),
} as const

export type WalletModel = { [k in keyof typeof WalletModel]: UnwrapSchema<(typeof WalletModel)[k]> }
