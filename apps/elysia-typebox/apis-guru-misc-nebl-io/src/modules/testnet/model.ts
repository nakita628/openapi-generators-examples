import { t, type UnwrapSchema } from 'elysia'

export const TestnetModel = {
  testnet_getFaucetQuery: t.Object({ address: t.String(), amount: t.Optional(t.Number()) }),
  testnet_getAddressParams: t.Object({ address: t.String() }),
  testnet_getAddressBalanceParams: t.Object({ address: t.String() }),
  testnet_getAddressTotalReceivedParams: t.Object({ address: t.String() }),
  testnet_getAddressTotalSentParams: t.Object({ address: t.String() }),
  testnet_getAddressUnconfirmedBalanceParams: t.Object({ address: t.String() }),
  testnet_getAddressUtxosParams: t.Object({ address: t.String() }),
  testnet_getBlockIndexParams: t.Object({ blockindex: t.Number() }),
  testnet_getBlockParams: t.Object({ blockhash: t.String() }),
  testnet_getRawTxParams: t.Object({ txid: t.String() }),
  testnet_getStatusQuery: t.Object({ q: t.Optional(t.String()) }),
  testnet_getTxParams: t.Object({ txid: t.String() }),
  testnet_getTxsQuery: t.Object({
    address: t.Optional(t.String()),
    block: t.Optional(t.String()),
    pageNum: t.Optional(t.Number()),
  }),
  testnet_getAddressInfoParams: t.Object({ address: t.String() }),
  testnet_getTokenHoldersParams: t.Object({ tokenid: t.String() }),
  testnet_getTokenIdParams: t.Object({ tokensymbol: t.String() }),
  testnet_getTokenMetadataParams: t.Object({ tokenid: t.String() }),
  testnet_getTokenMetadataQuery: t.Object({ verbosity: t.Optional(t.Number()) }),
  testnet_getTokenMetadataOfUtxoParams: t.Object({ tokenid: t.String(), utxo: t.String() }),
  testnet_getTokenMetadataOfUtxoQuery: t.Object({ verbosity: t.Optional(t.Number()) }),
  testnet_getTransactionInfoParams: t.Object({ txid: t.String() }),
} as const

export type TestnetModel = {
  [k in keyof typeof TestnetModel]: UnwrapSchema<(typeof TestnetModel)[k]>
}
