import { type } from 'arktype'

export const AddressSchema = type({ ethereumaddress: 'string' })

export type AddressSchema = typeof AddressSchema.infer

export const CipherparamsSchema = type({ iv: 'string' })

export type CipherparamsSchema = typeof CipherparamsSchema.infer

export const KdfparamsSchema = type({
  dklen: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  n: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  p: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  r: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  salt: 'string',
})

export type KdfparamsSchema = typeof KdfparamsSchema.infer

export const CryptoSchema = type({
  cipher: 'string',
  cipherparams: CipherparamsSchema,
  ciphertext: 'string',
  kdf: 'string',
  kdfparams: KdfparamsSchema,
  mac: 'string',
})

export type CryptoSchema = typeof CryptoSchema.infer

export const ContentSchema = type({
  address: 'string',
  crypto: CryptoSchema,
  id: 'string',
  version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ContentSchema = typeof ContentSchema.infer

export const FailedIpnSchema = type({
  action: 'string',
  amount: 'string',
  contractaddress: 'string',
  ethereumaddress: 'string',
  id: 'string',
  timestamp: 'string',
  url: 'string',
})

export type FailedIpnSchema = typeof FailedIpnSchema.infer

export const IpnSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  url: 'string',
})

export type IpnSchema = typeof IpnSchema.infer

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
})

export type TransactionSchema = typeof TransactionSchema.infer

export const ClearAddressSchema = type({
  amount: 'number',
  ethereumaddress: 'string',
  gas: 'number',
  newaddress: 'string',
  ok: 'boolean',
  total: 'string',
  txid: 'string',
})

export type ClearAddressSchema = typeof ClearAddressSchema.infer

export const ClearAddressRequestSchema = type({
  ethereumaddress: 'string',
  newaddress: 'string',
  password: 'string',
})

export type ClearAddressRequestSchema = typeof ClearAddressRequestSchema.infer

export const DeleteAddressSchema = type({
  deleted: 'boolean',
  ethereumaddress: 'string',
  ok: 'boolean',
})

export type DeleteAddressSchema = typeof DeleteAddressSchema.infer

export const DeleteAddressRequestSchema = type({ ethereumaddress: 'string', password: 'string' })

export type DeleteAddressRequestSchema = typeof DeleteAddressRequestSchema.infer

export const ExportAddressSchema = type({ content: 'string', filename: 'string', ok: 'boolean' })

export type ExportAddressSchema = typeof ExportAddressSchema.infer

export const ExportAddressRequestSchema = type({ ethaddress: 'string', password: 'string' })

export type ExportAddressRequestSchema = typeof ExportAddressRequestSchema.infer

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
})

export type GetBlockSchema = typeof GetBlockSchema.infer

export const GetBlockRequestSchema = type({ block: 'string' })

export type GetBlockRequestSchema = typeof GetBlockRequestSchema.infer

export const GetEthereumBalanceSchema = type({
  balance: 'number',
  ethereumaddress: 'string',
  ok: 'boolean',
})

export type GetEthereumBalanceSchema = typeof GetEthereumBalanceSchema.infer

export const GetEthereumBalanceRequestSchema = type({ ethereumaddress: 'string' })

export type GetEthereumBalanceRequestSchema = typeof GetEthereumBalanceRequestSchema.infer

export const GetExchangeRateSchema = type({ currency: 'string', ok: 'boolean', rate: 'number' })

export type GetExchangeRateSchema = typeof GetExchangeRateSchema.infer

export const GetExchangeRateRequestSchema = type({ currency: 'string' })

export type GetExchangeRateRequestSchema = typeof GetExchangeRateRequestSchema.infer

export const GetGasPriceSchema = type({
  gasprice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ok: 'boolean',
})

export type GetGasPriceSchema = typeof GetGasPriceSchema.infer

export const GetLastBlockNumberSchema = type({
  blocknumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ok: 'boolean',
})

export type GetLastBlockNumberSchema = typeof GetLastBlockNumberSchema.infer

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
})

export type GetTokenSchema = typeof GetTokenSchema.infer

export const GetTokenBalanceSchema = type({
  balance: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  contractaddress: 'string',
  ethereumaddress: 'string',
  ok: 'boolean',
})

export type GetTokenBalanceSchema = typeof GetTokenBalanceSchema.infer

export const GetTokenBalanceRequestSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
})

export type GetTokenBalanceRequestSchema = typeof GetTokenBalanceRequestSchema.infer

export const GetTokenRequestSchema = type({ contractaddress: 'string' })

export type GetTokenRequestSchema = typeof GetTokenRequestSchema.infer

export const GetTransactionsSchema = type({
  ok: 'boolean',
  transactions: type(TransactionSchema).array(),
})

export type GetTransactionsSchema = typeof GetTransactionsSchema.infer

export const GetTransactionsRequestSchema = type({ txid: 'string' })

export type GetTransactionsRequestSchema = typeof GetTransactionsRequestSchema.infer

export const ImportAddressSchema = type({ ethaddress: 'string', filename: 'string', ok: 'boolean' })

export type ImportAddressSchema = typeof ImportAddressSchema.infer

export const ImportAddressRequestSchema = type({
  content: ContentSchema,
  filename: 'string',
  password: 'string',
})

export type ImportAddressRequestSchema = typeof ImportAddressRequestSchema.infer

export const ListAddressesSchema = type({ addresses: type(AddressSchema).array(), ok: 'boolean' })

export type ListAddressesSchema = typeof ListAddressesSchema.infer

export const ListFailedIPNsSchema = type({
  failed_ipns: type(FailedIpnSchema).array(),
  ok: 'boolean',
})

export type ListFailedIPNsSchema = typeof ListFailedIPNsSchema.infer

export const ListSubscribedAddressesSchema = type({ ipns: type(IpnSchema).array(), ok: 'boolean' })

export type ListSubscribedAddressesSchema = typeof ListSubscribedAddressesSchema.infer

export const NewAddressSchema = type({
  ethereumaddress: 'string',
  ok: 'boolean',
  password: 'string',
})

export type NewAddressSchema = typeof NewAddressSchema.infer

export const NewAddressRequestSchema = type({ password: 'string' })

export type NewAddressRequestSchema = typeof NewAddressRequestSchema.infer

export const ResendFailedIPNSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ok: 'boolean',
})

export type ResendFailedIPNSchema = typeof ResendFailedIPNSchema.infer

export const ResendFailedIPNRequestSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ResendFailedIPNRequestSchema = typeof ResendFailedIPNRequestSchema.infer

export const SendEthereumSchema = type({
  amount: 'string',
  from: 'string',
  ok: 'boolean',
  to: 'string',
  txid: 'string',
})

export type SendEthereumSchema = typeof SendEthereumSchema.infer

export const SendEthereumRequestSchema = type({
  amount: 'number',
  from: 'string',
  password: 'string',
  to: 'string',
})

export type SendEthereumRequestSchema = typeof SendEthereumRequestSchema.infer

export const SendTokenSchema = type({
  amount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  contractaddress: 'string',
  from: 'string',
  identifier: 'string',
  ok: 'boolean',
  to: 'string',
  txid: 'string',
})

export type SendTokenSchema = typeof SendTokenSchema.infer

export const SendTokenRequestSchema = type({
  amount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  contractaddress: 'string',
  from: 'string',
  identifier: 'string',
  password: 'string',
  to: 'string',
})

export type SendTokenRequestSchema = typeof SendTokenRequestSchema.infer

export const SubscribeAddressSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  ok: 'boolean',
  url: 'string',
})

export type SubscribeAddressSchema = typeof SubscribeAddressSchema.infer

export const SubscribeAddressRequestSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  url: 'string',
})

export type SubscribeAddressRequestSchema = typeof SubscribeAddressRequestSchema.infer

export const UnsubscribeAddressSchema = type({
  contractaddress: 'string',
  deleted: 'boolean',
  ethereumaddress: 'string',
  ok: 'boolean',
  url: 'string',
})

export type UnsubscribeAddressSchema = typeof UnsubscribeAddressSchema.infer

export const UnsubscribeAddressRequestSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  url: 'string',
})

export type UnsubscribeAddressRequestSchema = typeof UnsubscribeAddressRequestSchema.infer
