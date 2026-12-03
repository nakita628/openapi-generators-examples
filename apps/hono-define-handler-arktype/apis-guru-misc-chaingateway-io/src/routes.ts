import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AddressSchema = type({ ethereumaddress: 'string' })

export type Address = typeof AddressSchema.infer

export const CipherparamsSchema = type({ iv: 'string' })

export type Cipherparams = typeof CipherparamsSchema.infer

export const KdfparamsSchema = type({
  dklen: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  n: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  p: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  r: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  salt: 'string',
})

export type Kdfparams = typeof KdfparamsSchema.infer

export const CryptoSchema = type({
  cipher: 'string',
  cipherparams: CipherparamsSchema,
  ciphertext: 'string',
  kdf: 'string',
  kdfparams: KdfparamsSchema,
  mac: 'string',
})

export type Crypto = typeof CryptoSchema.infer

export const ContentSchema = type({
  address: 'string',
  crypto: CryptoSchema,
  id: 'string',
  version: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type Content = typeof ContentSchema.infer

export const FailedIpnSchema = type({
  action: 'string',
  amount: 'string',
  contractaddress: 'string',
  ethereumaddress: 'string',
  id: 'string',
  timestamp: 'string',
  url: 'string',
})

export type FailedIpn = typeof FailedIpnSchema.infer

export const IpnSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  url: 'string',
})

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
})

export type Transaction = typeof TransactionSchema.infer

export const ClearAddressSchema = type({
  amount: 'number',
  ethereumaddress: 'string',
  gas: 'number',
  newaddress: 'string',
  ok: 'boolean',
  total: 'string',
  txid: 'string',
})

export type ClearAddress = typeof ClearAddressSchema.infer

export const ClearAddressRequestSchema = type({
  ethereumaddress: 'string',
  newaddress: 'string',
  password: 'string',
})

export type ClearAddressRequest = typeof ClearAddressRequestSchema.infer

export const DeleteAddressSchema = type({
  deleted: 'boolean',
  ethereumaddress: 'string',
  ok: 'boolean',
})

export type DeleteAddress = typeof DeleteAddressSchema.infer

export const DeleteAddressRequestSchema = type({ ethereumaddress: 'string', password: 'string' })

export type DeleteAddressRequest = typeof DeleteAddressRequestSchema.infer

export const ExportAddressSchema = type({ content: 'string', filename: 'string', ok: 'boolean' })

export type ExportAddress = typeof ExportAddressSchema.infer

export const ExportAddressRequestSchema = type({ ethaddress: 'string', password: 'string' })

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
})

export type GetBlock = typeof GetBlockSchema.infer

export const GetBlockRequestSchema = type({ block: 'string' })

export type GetBlockRequest = typeof GetBlockRequestSchema.infer

export const GetEthereumBalanceSchema = type({
  balance: 'number',
  ethereumaddress: 'string',
  ok: 'boolean',
})

export type GetEthereumBalance = typeof GetEthereumBalanceSchema.infer

export const GetEthereumBalanceRequestSchema = type({ ethereumaddress: 'string' })

export type GetEthereumBalanceRequest = typeof GetEthereumBalanceRequestSchema.infer

export const GetExchangeRateSchema = type({ currency: 'string', ok: 'boolean', rate: 'number' })

export type GetExchangeRate = typeof GetExchangeRateSchema.infer

export const GetExchangeRateRequestSchema = type({ currency: 'string' })

export type GetExchangeRateRequest = typeof GetExchangeRateRequestSchema.infer

export const GetGasPriceSchema = type({
  gasprice: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ok: 'boolean',
})

export type GetGasPrice = typeof GetGasPriceSchema.infer

export const GetLastBlockNumberSchema = type({
  blocknumber: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ok: 'boolean',
})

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
})

export type GetToken = typeof GetTokenSchema.infer

export const GetTokenBalanceSchema = type({
  balance: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  contractaddress: 'string',
  ethereumaddress: 'string',
  ok: 'boolean',
})

export type GetTokenBalance = typeof GetTokenBalanceSchema.infer

export const GetTokenBalanceRequestSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
})

export type GetTokenBalanceRequest = typeof GetTokenBalanceRequestSchema.infer

export const GetTokenRequestSchema = type({ contractaddress: 'string' })

export type GetTokenRequest = typeof GetTokenRequestSchema.infer

export const GetTransactionsSchema = type({
  ok: 'boolean',
  transactions: type(TransactionSchema).array(),
})

export type GetTransactions = typeof GetTransactionsSchema.infer

export const GetTransactionsRequestSchema = type({ txid: 'string' })

export type GetTransactionsRequest = typeof GetTransactionsRequestSchema.infer

export const ImportAddressSchema = type({ ethaddress: 'string', filename: 'string', ok: 'boolean' })

export type ImportAddress = typeof ImportAddressSchema.infer

export const ImportAddressRequestSchema = type({
  content: ContentSchema,
  filename: 'string',
  password: 'string',
})

export type ImportAddressRequest = typeof ImportAddressRequestSchema.infer

export const ListAddressesSchema = type({ addresses: type(AddressSchema).array(), ok: 'boolean' })

export type ListAddresses = typeof ListAddressesSchema.infer

export const ListFailedIPNsSchema = type({
  failed_ipns: type(FailedIpnSchema).array(),
  ok: 'boolean',
})

export type ListFailedIPNs = typeof ListFailedIPNsSchema.infer

export const ListSubscribedAddressesSchema = type({ ipns: type(IpnSchema).array(), ok: 'boolean' })

export type ListSubscribedAddresses = typeof ListSubscribedAddressesSchema.infer

export const NewAddressSchema = type({
  ethereumaddress: 'string',
  ok: 'boolean',
  password: 'string',
})

export type NewAddress = typeof NewAddressSchema.infer

export const NewAddressRequestSchema = type({ password: 'string' })

export type NewAddressRequest = typeof NewAddressRequestSchema.infer

export const ResendFailedIPNSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  ok: 'boolean',
})

export type ResendFailedIPN = typeof ResendFailedIPNSchema.infer

export const ResendFailedIPNRequestSchema = type({
  id: 'number.integer >= -2147483648 & number.integer <= 2147483647',
})

export type ResendFailedIPNRequest = typeof ResendFailedIPNRequestSchema.infer

export const SendEthereumSchema = type({
  amount: 'string',
  from: 'string',
  ok: 'boolean',
  to: 'string',
  txid: 'string',
})

export type SendEthereum = typeof SendEthereumSchema.infer

export const SendEthereumRequestSchema = type({
  amount: 'number',
  from: 'string',
  password: 'string',
  to: 'string',
})

export type SendEthereumRequest = typeof SendEthereumRequestSchema.infer

export const SendTokenSchema = type({
  amount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  contractaddress: 'string',
  from: 'string',
  identifier: 'string',
  ok: 'boolean',
  to: 'string',
  txid: 'string',
})

export type SendToken = typeof SendTokenSchema.infer

export const SendTokenRequestSchema = type({
  amount: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  contractaddress: 'string',
  from: 'string',
  identifier: 'string',
  password: 'string',
  to: 'string',
})

export type SendTokenRequest = typeof SendTokenRequestSchema.infer

export const SubscribeAddressSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  ok: 'boolean',
  url: 'string',
})

export type SubscribeAddress = typeof SubscribeAddressSchema.infer

export const SubscribeAddressRequestSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  url: 'string',
})

export type SubscribeAddressRequest = typeof SubscribeAddressRequestSchema.infer

export const UnsubscribeAddressSchema = type({
  contractaddress: 'string',
  deleted: 'boolean',
  ethereumaddress: 'string',
  ok: 'boolean',
  url: 'string',
})

export type UnsubscribeAddress = typeof UnsubscribeAddressSchema.infer

export const UnsubscribeAddressRequestSchema = type({
  contractaddress: 'string',
  ethereumaddress: 'string',
  url: 'string',
})

export type UnsubscribeAddressRequest = typeof UnsubscribeAddressRequestSchema.infer

export const postClearAddressHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': ClearAddressRequestSchema['~standard'] },
  response: { '~standard': ClearAddressSchema['~standard'] },
})

export const postDeleteAddressHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': DeleteAddressRequestSchema['~standard'] },
  response: { '~standard': DeleteAddressSchema['~standard'] },
})

export const postExportAddressHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': ExportAddressRequestSchema['~standard'] },
  response: { '~standard': ExportAddressSchema['~standard'] },
})

export const postGetBlockHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': GetBlockRequestSchema['~standard'] },
  response: { '~standard': GetBlockSchema['~standard'] },
})

export const postGetEthereumBalanceHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': GetEthereumBalanceRequestSchema['~standard'] },
  response: { '~standard': GetEthereumBalanceSchema['~standard'] },
})

export const postGetExchangeRateHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': GetExchangeRateRequestSchema['~standard'] },
  response: { '~standard': GetExchangeRateSchema['~standard'] },
})

export const postGetGasPriceHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', authorization: 'string' })['~standard'] },
  response: { '~standard': GetGasPriceSchema['~standard'] },
})

export const postGetLastBlockNumberHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', authorization: 'string' })['~standard'] },
  response: { '~standard': GetLastBlockNumberSchema['~standard'] },
})

export const postGetTokenHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': GetTokenRequestSchema['~standard'] },
  response: { '~standard': GetTokenSchema['~standard'] },
})

export const postGetTokenBalanceHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': GetTokenBalanceRequestSchema['~standard'] },
  response: { '~standard': GetTokenBalanceSchema['~standard'] },
})

export const postGetTransactionsHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': GetTransactionsRequestSchema['~standard'] },
  response: { '~standard': GetTransactionsSchema['~standard'] },
})

export const postImportAddressHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': ImportAddressRequestSchema['~standard'] },
  response: { '~standard': ImportAddressSchema['~standard'] },
})

export const postListAddressesHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', authorization: 'string' })['~standard'] },
  response: { '~standard': ListAddressesSchema['~standard'] },
})

export const postListFailedIPNsHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', authorization: 'string' })['~standard'] },
  response: { '~standard': ListFailedIPNsSchema['~standard'] },
})

export const postListSubscribedAddressesHandler = defineHandler({
  header: { '~standard': type({ 'content-type': 'string', authorization: 'string' })['~standard'] },
  response: { '~standard': ListSubscribedAddressesSchema['~standard'] },
})

export const postNewAddressHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': NewAddressRequestSchema['~standard'] },
  response: { '~standard': NewAddressSchema['~standard'] },
})

export const postResendFailedIPNHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': ResendFailedIPNRequestSchema['~standard'] },
  response: { '~standard': ResendFailedIPNSchema['~standard'] },
})

export const postSendEthereumHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': SendEthereumRequestSchema['~standard'] },
  response: { '~standard': SendEthereumSchema['~standard'] },
})

export const postSendTokenHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': SendTokenRequestSchema['~standard'] },
  response: { '~standard': SendTokenSchema['~standard'] },
})

export const postSubscribeAddressHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': SubscribeAddressRequestSchema['~standard'] },
  response: { '~standard': SubscribeAddressSchema['~standard'] },
})

export const postUnsubscribeAddressHandler = defineHandler({
  header: { '~standard': type({ authorization: 'string' })['~standard'] },
  json: { '~standard': UnsubscribeAddressRequestSchema['~standard'] },
  response: { '~standard': UnsubscribeAddressSchema['~standard'] },
})
