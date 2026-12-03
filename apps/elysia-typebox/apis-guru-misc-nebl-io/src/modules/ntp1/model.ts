import { t, type UnwrapSchema } from 'elysia'

export const Ntp1Model = {
  getAddressInfoParams: t.Object({ address: t.String() }),
  getTokenHoldersParams: t.Object({ tokenid: t.String() }),
  getTokenIdParams: t.Object({ tokensymbol: t.String() }),
  getTokenMetadataParams: t.Object({ tokenid: t.String() }),
  getTokenMetadataQuery: t.Object({ verbosity: t.Optional(t.Number()) }),
  getTokenMetadataOfUtxoParams: t.Object({ tokenid: t.String(), utxo: t.String() }),
  getTokenMetadataOfUtxoQuery: t.Object({ verbosity: t.Optional(t.Number()) }),
  getTransactionInfoParams: t.Object({ txid: t.String() }),
} as const

export type Ntp1Model = { [k in keyof typeof Ntp1Model]: UnwrapSchema<(typeof Ntp1Model)[k]> }
