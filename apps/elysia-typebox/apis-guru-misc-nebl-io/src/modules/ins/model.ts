import { t, type UnwrapSchema } from 'elysia'

export const InsModel = {
  getAddressParams: t.Object({ address: t.String() }),
  getAddressBalanceParams: t.Object({ address: t.String() }),
  getAddressTotalReceivedParams: t.Object({ address: t.String() }),
  getAddressTotalSentParams: t.Object({ address: t.String() }),
  getAddressUnconfirmedBalanceParams: t.Object({ address: t.String() }),
  getAddressUtxosParams: t.Object({ address: t.String() }),
  getBlockIndexParams: t.Object({ blockindex: t.Number() }),
  getBlockParams: t.Object({ blockhash: t.String() }),
  getRawTxParams: t.Object({ txid: t.String() }),
  getStatusQuery: t.Object({ q: t.Optional(t.String()) }),
  getTxParams: t.Object({ txid: t.String() }),
  getTxsQuery: t.Object({
    address: t.Optional(t.String()),
    block: t.Optional(t.String()),
    pageNum: t.Optional(t.Number()),
  }),
} as const

export type InsModel = { [k in keyof typeof InsModel]: UnwrapSchema<(typeof InsModel)[k]> }
