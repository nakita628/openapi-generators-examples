import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AddressSchema = type({ ethereumaddress: 'string' }).configure({ ref: 'Address' })

export type Address = typeof AddressSchema.infer

export const CipherparamsSchema = type({ iv: 'string' }).configure({ ref: 'Cipherparams' })

export type Cipherparams = typeof CipherparamsSchema.infer

export const KdfparamsSchema = type({
  dklen: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  n: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  p: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  r: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  salt: 'string',
}).configure({ ref: 'Kdfparams' })

export type Kdfparams = typeof KdfparamsSchema.infer

export const CryptoSchema = type({
  cipher: 'string',
  cipherparams: CipherparamsSchema,
  ciphertext: 'string',
  kdf: 'string',
  kdfparams: KdfparamsSchema,
  mac: 'string',
}).configure({ ref: 'Crypto' })

export type Crypto = typeof CryptoSchema.infer

export const ContentSchema = type({
  address: 'string',
  crypto: CryptoSchema,
  id: 'string',
  version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'Content' })

export type Content = typeof ContentSchema.infer

export const FailedIpnSchema = type({
  action: 'string',
  amount: 'string',
  contractaddress: 'string',
  ethereumaddress: 'string',
  id: 'string',
  timestamp: 'string',
  url: 'string',
}).configure({ ref: 'FailedIpn' })

export type FailedIpn = typeof FailedIpnSchema.infer

export const IpnSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  url: 'string',
}).configure({ ref: 'Ipn' })

export type Ipn = typeof IpnSchema.infer

export const TransactionSchema = type({
  amount: 'string',
  block_number: 'string',
  contract_address: 'string',
  from: 'string',
  gas: 'string',
  gas_price: 'string',
  to: 'string',
  token_decimals: 'string',
  token_name: 'string',
  token_supply: 'string',
  token_symbol: 'string',
  txid: 'string',
  type: 'string',
}).configure({ ref: 'Transaction' })

export type Transaction = typeof TransactionSchema.infer

export const ClearAddressSchema = type({
  amount: 'number',
  ethereumaddress: 'string',
  gas: 'number',
  newaddress: 'string',
  ok: 'boolean',
  total: 'string',
  txid: 'string',
}).configure({ ref: 'clearAddress' })

export type ClearAddress = typeof ClearAddressSchema.infer

export const ClearAddressRequestSchema = type({
  ethereumaddress: 'string',
  newaddress: 'string',
  password: 'string',
}).configure({ ref: 'clearAddressRequest' })

export type ClearAddressRequest = typeof ClearAddressRequestSchema.infer

export const DeleteAddressSchema = type({
  deleted: 'boolean',
  ethereumaddress: 'string',
  ok: 'boolean',
}).configure({ ref: 'deleteAddress' })

export type DeleteAddress = typeof DeleteAddressSchema.infer

export const DeleteAddressRequestSchema = type({
  ethereumaddress: 'string',
  password: 'string',
}).configure({ ref: 'deleteAddressRequest' })

export type DeleteAddressRequest = typeof DeleteAddressRequestSchema.infer

export const ExportAddressSchema = type({
  content: 'string',
  filename: 'string',
  ok: 'boolean',
}).configure({ ref: 'exportAddress' })

export type ExportAddress = typeof ExportAddressSchema.infer

export const ExportAddressRequestSchema = type({
  ethaddress: 'string',
  password: 'string',
}).configure({ ref: 'exportAddressRequest' })

export type ExportAddressRequest = typeof ExportAddressRequestSchema.infer

export const GetBlockSchema = type({
  block_number: 'string',
  difficulty: 'string',
  gas_limit: 'string',
  gas_used: 'string',
  hash: 'string',
  miner: 'string',
  ok: 'boolean',
  parent_hash: 'string',
  size_in_bytes: 'string',
  time_stamp: 'string',
  transactions_count: 'string',
}).configure({ ref: 'getBlock' })

export type GetBlock = typeof GetBlockSchema.infer

export const GetBlockRequestSchema = type({ block: 'string' }).configure({ ref: 'getBlockRequest' })

export type GetBlockRequest = typeof GetBlockRequestSchema.infer

export const GetEthereumBalanceSchema = type({
  balance: 'number',
  ethereumaddress: 'string',
  ok: 'boolean',
}).configure({ ref: 'getEthereumBalance' })

export type GetEthereumBalance = typeof GetEthereumBalanceSchema.infer

export const GetEthereumBalanceRequestSchema = type({ ethereumaddress: 'string' }).configure({
  ref: 'getEthereumBalanceRequest',
})

export type GetEthereumBalanceRequest = typeof GetEthereumBalanceRequestSchema.infer

export const GetExchangeRateSchema = type({
  currency: 'string',
  ok: 'boolean',
  rate: 'number',
}).configure({ ref: 'getExchangeRate' })

export type GetExchangeRate = typeof GetExchangeRateSchema.infer

export const GetExchangeRateRequestSchema = type({ currency: 'string' }).configure({
  ref: 'getExchangeRateRequest',
})

export type GetExchangeRateRequest = typeof GetExchangeRateRequestSchema.infer

export const GetGasPriceSchema = type({
  gasprice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ok: 'boolean',
}).configure({ ref: 'getGasPrice' })

export type GetGasPrice = typeof GetGasPriceSchema.infer

export const GetLastBlockNumberSchema = type({
  blocknumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ok: 'boolean',
}).configure({ ref: 'getLastBlockNumber' })

export type GetLastBlockNumber = typeof GetLastBlockNumberSchema.infer

export const GetTokenSchema = type({
  contractaddress: 'string',
  decimals: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  name: 'string',
  ok: 'boolean',
  supply: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  symbol: 'string',
}).configure({ ref: 'getToken' })

export type GetToken = typeof GetTokenSchema.infer

export const GetTokenBalanceSchema = type({
  balance: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  contractaddress: 'string',
  ethereumaddress: 'string',
  ok: 'boolean',
}).configure({ ref: 'getTokenBalance' })

export type GetTokenBalance = typeof GetTokenBalanceSchema.infer

export const GetTokenBalanceRequestSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
}).configure({ ref: 'getTokenBalanceRequest' })

export type GetTokenBalanceRequest = typeof GetTokenBalanceRequestSchema.infer

export const GetTokenRequestSchema = type({ contractaddress: 'string' }).configure({
  ref: 'getTokenRequest',
})

export type GetTokenRequest = typeof GetTokenRequestSchema.infer

export const GetTransactionsSchema = type({
  ok: 'boolean',
  transactions: type(TransactionSchema).array(),
}).configure({ ref: 'getTransactions' })

export type GetTransactions = typeof GetTransactionsSchema.infer

export const GetTransactionsRequestSchema = type({ txid: 'string' }).configure({
  ref: 'getTransactionsRequest',
})

export type GetTransactionsRequest = typeof GetTransactionsRequestSchema.infer

export const ImportAddressSchema = type({
  ethaddress: 'string',
  filename: 'string',
  ok: 'boolean',
}).configure({ ref: 'importAddress' })

export type ImportAddress = typeof ImportAddressSchema.infer

export const ImportAddressRequestSchema = type({
  content: ContentSchema,
  filename: 'string',
  password: 'string',
}).configure({ ref: 'importAddressRequest' })

export type ImportAddressRequest = typeof ImportAddressRequestSchema.infer

export const ListAddressesSchema = type({
  addresses: type(AddressSchema).array(),
  ok: 'boolean',
}).configure({ ref: 'listAddresses' })

export type ListAddresses = typeof ListAddressesSchema.infer

export const ListFailedIPNsSchema = type({
  failed_ipns: type(FailedIpnSchema).array(),
  ok: 'boolean',
}).configure({ ref: 'listFailedIPNs' })

export type ListFailedIPNs = typeof ListFailedIPNsSchema.infer

export const ListSubscribedAddressesSchema = type({
  ipns: type(IpnSchema).array(),
  ok: 'boolean',
}).configure({ ref: 'listSubscribedAddresses' })

export type ListSubscribedAddresses = typeof ListSubscribedAddressesSchema.infer

export const NewAddressSchema = type({
  ethereumaddress: 'string',
  ok: 'boolean',
  password: 'string',
}).configure({ ref: 'newAddress' })

export type NewAddress = typeof NewAddressSchema.infer

export const NewAddressRequestSchema = type({ password: 'string' }).configure({
  ref: 'newAddressRequest',
})

export type NewAddressRequest = typeof NewAddressRequestSchema.infer

export const ResendFailedIPNSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ok: 'boolean',
}).configure({ ref: 'resendFailedIPN' })

export type ResendFailedIPN = typeof ResendFailedIPNSchema.infer

export const ResendFailedIPNRequestSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'resendFailedIPNRequest' })

export type ResendFailedIPNRequest = typeof ResendFailedIPNRequestSchema.infer

export const SendEthereumSchema = type({
  amount: 'string',
  from: 'string',
  ok: 'boolean',
  to: 'string',
  txid: 'string',
}).configure({ ref: 'sendEthereum' })

export type SendEthereum = typeof SendEthereumSchema.infer

export const SendEthereumRequestSchema = type({
  amount: 'number',
  from: 'string',
  password: 'string',
  to: 'string',
}).configure({ ref: 'sendEthereumRequest' })

export type SendEthereumRequest = typeof SendEthereumRequestSchema.infer

export const SendTokenSchema = type({
  amount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  contractaddress: 'string',
  from: 'string',
  identifier: 'string',
  ok: 'boolean',
  to: 'string',
  txid: 'string',
}).configure({ ref: 'sendToken' })

export type SendToken = typeof SendTokenSchema.infer

export const SendTokenRequestSchema = type({
  amount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  contractaddress: 'string',
  from: 'string',
  identifier: 'string',
  password: 'string',
  to: 'string',
}).configure({ ref: 'sendTokenRequest' })

export type SendTokenRequest = typeof SendTokenRequestSchema.infer

export const SubscribeAddressSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  ok: 'boolean',
  url: 'string',
}).configure({ ref: 'subscribeAddress' })

export type SubscribeAddress = typeof SubscribeAddressSchema.infer

export const SubscribeAddressRequestSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  url: 'string',
}).configure({ ref: 'subscribeAddressRequest' })

export type SubscribeAddressRequest = typeof SubscribeAddressRequestSchema.infer

export const UnsubscribeAddressSchema = type({
  contractaddress: 'string',
  deleted: 'boolean',
  ethereumaddress: 'string',
  ok: 'boolean',
  url: 'string',
}).configure({ ref: 'unsubscribeAddress' })

export type UnsubscribeAddress = typeof UnsubscribeAddressSchema.infer

export const UnsubscribeAddressRequestSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  url: 'string',
}).configure({ ref: 'unsubscribeAddressRequest' })

export type UnsubscribeAddressRequest = typeof UnsubscribeAddressRequestSchema.infer
