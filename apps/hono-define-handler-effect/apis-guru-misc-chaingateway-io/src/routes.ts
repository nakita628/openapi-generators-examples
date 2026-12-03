import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AddressSchema = Schema.Struct({ ethereumaddress: Schema.String }).annotate({
  jsonSchemaExamples: [{ ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }],
})

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const CipherparamsSchema = Schema.Struct({ iv: Schema.String }).annotate({
  jsonSchemaExamples: [{ iv: '76e6f2497b9f2a8e024fc752a5418a6d' }],
})

export type Cipherparams = Schema.Schema.Type<typeof CipherparamsSchema>

export const KdfparamsSchema = Schema.Struct({
  dklen: Schema.Number.check(Schema.isInt32()),
  n: Schema.Number.check(Schema.isInt32()),
  p: Schema.Number.check(Schema.isInt32()),
  r: Schema.Number.check(Schema.isInt32()),
  salt: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      dklen: 32,
      n: 131072,
      p: 1,
      r: 8,
      salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
    },
  ],
})

export type Kdfparams = Schema.Schema.Type<typeof KdfparamsSchema>

export const CryptoSchema = Schema.Struct({
  cipher: Schema.String,
  cipherparams: CipherparamsSchema,
  ciphertext: Schema.String,
  kdf: Schema.String,
  kdfparams: KdfparamsSchema,
  mac: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      cipher: 'aes-128-ctr',
      cipherparams: { iv: '76e6f2497b9f2a8e024fc752a5418a6d' },
      ciphertext: '9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f',
      kdf: 'scrypt',
      kdfparams: {
        dklen: 32,
        n: 131072,
        p: 1,
        r: 8,
        salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
      },
      mac: 'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9',
    },
  ],
})

export type Crypto = Schema.Schema.Type<typeof CryptoSchema>

export const ContentSchema = Schema.Struct({
  address: Schema.String,
  crypto: CryptoSchema,
  id: Schema.String,
  version: Schema.Number.check(Schema.isInt32()),
}).annotate({
  jsonSchemaExamples: [
    {
      address: '71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      crypto: {
        cipher: 'aes-128-ctr',
        cipherparams: { iv: '76e6f2497b9f2a8e024fc752a5418a6d' },
        ciphertext: '9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f',
        kdf: 'scrypt',
        kdfparams: {
          dklen: 32,
          n: 131072,
          p: 1,
          r: 8,
          salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
        },
        mac: 'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9',
      },
      id: '85b790ff-408e-42b8-b123-bec9523964dc',
      version: 3,
    },
  ],
})

export type Content = Schema.Schema.Type<typeof ContentSchema>

export const FailedIpnSchema = Schema.Struct({
  action: Schema.String,
  amount: Schema.String,
  contractaddress: Schema.String,
  ethereumaddress: Schema.String,
  id: Schema.String,
  timestamp: Schema.String,
  url: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      action: 'deposit',
      amount: '496588.7771277759',
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      id: '17766',
      timestamp: '2020-09-19 14:33:01',
      url: 'https://yoururl.com/ipnreceiver.php',
    },
  ],
})

export type FailedIpn = Schema.Schema.Type<typeof FailedIpnSchema>

export const IpnSchema = Schema.Struct({
  contractaddress: Schema.String,
  ethereumaddress: Schema.String,
  url: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      url: 'https://yoururl.com/ipnreceiver.php',
    },
  ],
})

export type Ipn = Schema.Schema.Type<typeof IpnSchema>

export const TransactionSchema = Schema.Struct({
  amount: Schema.String,
  block_number: Schema.String,
  contract_address: Schema.String,
  from: Schema.String,
  gas: Schema.String,
  gas_price: Schema.String,
  to: Schema.String,
  token_decimals: Schema.String,
  token_name: Schema.String,
  token_supply: Schema.String,
  token_symbol: Schema.String,
  txid: Schema.String,
  type: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      amount: '10',
      block_number: '6432816',
      contract_address: '0x9E2B71e87d9304c4773674584EB9D0c838643568',
      from: '0x8dF9654c7D81c850FDd35D93292B2fC60e666bF0',
      gas: '90000',
      gas_price: '9',
      to: '0xbee9422f1b65687d0cb923bbd1fc5ccb9307e861',
      token_decimals: '18',
      token_name: 'Shopiblock',
      token_supply: '1000000000',
      token_symbol: 'SHB',
      txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b',
      type: 'ERC20',
    },
  ],
})

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const ClearAddressSchema = Schema.Struct({
  amount: Schema.Number,
  ethereumaddress: Schema.String,
  gas: Schema.Number,
  newaddress: Schema.String,
  ok: Schema.Boolean,
  total: Schema.String,
  txid: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 0.02300916225,
      ethereumaddress: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      gas: 0.0025199999999999997,
      newaddress: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      ok: true,
      total: '0.025529162250000000',
      txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
    },
  ],
})

export type ClearAddress = Schema.Schema.Type<typeof ClearAddressSchema>

export const ClearAddressRequestSchema = Schema.Struct({
  ethereumaddress: Schema.String,
  newaddress: Schema.String,
  password: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      ethereumaddress: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      newaddress: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      password: 'padN39QkRA2hJ',
    },
  ],
})

export type ClearAddressRequest = Schema.Schema.Type<typeof ClearAddressRequestSchema>

export const DeleteAddressSchema = Schema.Struct({
  deleted: Schema.Boolean,
  ethereumaddress: Schema.String,
  ok: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    { deleted: true, ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4', ok: true },
  ],
})

export type DeleteAddress = Schema.Schema.Type<typeof DeleteAddressSchema>

export const DeleteAddressRequestSchema = Schema.Struct({
  ethereumaddress: Schema.String,
  password: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { ethereumaddress: '0x71892689ed0d79d88ab6ea3783b571b8ece9bee3', password: 'padN39QkRA2hJ' },
  ],
})

export type DeleteAddressRequest = Schema.Schema.Type<typeof DeleteAddressRequestSchema>

export const ExportAddressSchema = Schema.Struct({
  content: Schema.String,
  filename: Schema.String,
  ok: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      content:
        "{'version':3,'id':'85b790ff-408e-42b8-b123-bec9523964dc','address':'71892889ed4d79d88ab6ea3783b571b8ece9bef4','crypto':{'ciphertext':'9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f','cipherparams':{'iv':'76e6f2497b9f2a8e024fc752a5418a6d'},'cipher':'aes-128-ctr','kdf':'scrypt','kdfparams':{'dklen':32,'salt':'d11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4','n':131072,'r':8,'p':1},'mac':'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9'}}",
      filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      ok: true,
    },
  ],
})

export type ExportAddress = Schema.Schema.Type<typeof ExportAddressSchema>

export const ExportAddressRequestSchema = Schema.Struct({
  ethaddress: Schema.String,
  password: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4', password: 'padN39QkRA2hJ' },
  ],
})

export type ExportAddressRequest = Schema.Schema.Type<typeof ExportAddressRequestSchema>

export const GetBlockSchema = Schema.Struct({
  block_number: Schema.String,
  difficulty: Schema.String,
  gas_limit: Schema.String,
  gas_used: Schema.String,
  hash: Schema.String,
  miner: Schema.String,
  ok: Schema.Boolean,
  parent_hash: Schema.String,
  size_in_bytes: Schema.String,
  time_stamp: Schema.String,
  transactions_count: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      block_number: '5000000',
      difficulty: '2546613975853490',
      gas_limit: '8000029',
      gas_used: '7994053',
      hash: '0x7d5a4369273c723454ac137f48a4f142b097aa2779464e6505f1b1c5e37b5382',
      miner: '0xb2930B35844a230f00E51431aCAe96Fe543a0347',
      ok: true,
      parent_hash: '0xcae4df80f5862e4321690857eded0d8a40136dafb8155453920bade5bd0c46c0',
      size_in_bytes: '24017',
      time_stamp: '2018-01-30 14:41:33',
      transactions_count: '109',
    },
  ],
})

export type GetBlock = Schema.Schema.Type<typeof GetBlockSchema>

export const GetBlockRequestSchema = Schema.Struct({ block: Schema.String }).annotate({
  jsonSchemaExamples: [{ block: '5000000' }],
})

export type GetBlockRequest = Schema.Schema.Type<typeof GetBlockRequestSchema>

export const GetEthereumBalanceSchema = Schema.Struct({
  balance: Schema.Number,
  ethereumaddress: Schema.String,
  ok: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      balance: 0.009956019840987648,
      ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
      ok: true,
    },
  ],
})

export type GetEthereumBalance = Schema.Schema.Type<typeof GetEthereumBalanceSchema>

export const GetEthereumBalanceRequestSchema = Schema.Struct({
  ethereumaddress: Schema.String,
}).annotate({
  jsonSchemaExamples: [{ ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce' }],
})

export type GetEthereumBalanceRequest = Schema.Schema.Type<typeof GetEthereumBalanceRequestSchema>

export const GetExchangeRateSchema = Schema.Struct({
  currency: Schema.String,
  ok: Schema.Boolean,
  rate: Schema.Number,
}).annotate({ jsonSchemaExamples: [{ currency: 'eur', ok: true, rate: 321.2 }] })

export type GetExchangeRate = Schema.Schema.Type<typeof GetExchangeRateSchema>

export const GetExchangeRateRequestSchema = Schema.Struct({ currency: Schema.String }).annotate({
  jsonSchemaExamples: [{ currency: 'eur' }],
})

export type GetExchangeRateRequest = Schema.Schema.Type<typeof GetExchangeRateRequestSchema>

export const GetGasPriceSchema = Schema.Struct({
  gasprice: Schema.Number.check(Schema.isInt32()),
  ok: Schema.Boolean,
}).annotate({ jsonSchemaExamples: [{ gasprice: 70, ok: true }] })

export type GetGasPrice = Schema.Schema.Type<typeof GetGasPriceSchema>

export const GetLastBlockNumberSchema = Schema.Struct({
  blocknumber: Schema.Number.check(Schema.isInt32()),
  ok: Schema.Boolean,
}).annotate({ jsonSchemaExamples: [{ blocknumber: 10892021, ok: true }] })

export type GetLastBlockNumber = Schema.Schema.Type<typeof GetLastBlockNumberSchema>

export const GetTokenSchema = Schema.Struct({
  contractaddress: Schema.String,
  decimals: Schema.Number.check(Schema.isInt32()),
  name: Schema.String,
  ok: Schema.Boolean,
  supply: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  symbol: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
      decimals: 2,
      name: 'Bitfranken',
      ok: true,
      supply: 76507131570,
      symbol: 'BIFRA',
    },
  ],
})

export type GetToken = Schema.Schema.Type<typeof GetTokenSchema>

export const GetTokenBalanceSchema = Schema.Struct({
  balance: Schema.Number.check(Schema.isInt32()),
  contractaddress: Schema.String,
  ethereumaddress: Schema.String,
  ok: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      balance: 9980,
      contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
      ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
      ok: true,
    },
  ],
})

export type GetTokenBalance = Schema.Schema.Type<typeof GetTokenBalanceSchema>

export const GetTokenBalanceRequestSchema = Schema.Struct({
  contractaddress: Schema.String,
  ethereumaddress: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
      ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
    },
  ],
})

export type GetTokenBalanceRequest = Schema.Schema.Type<typeof GetTokenBalanceRequestSchema>

export const GetTokenRequestSchema = Schema.Struct({ contractaddress: Schema.String }).annotate({
  jsonSchemaExamples: [{ contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915' }],
})

export type GetTokenRequest = Schema.Schema.Type<typeof GetTokenRequestSchema>

export const GetTransactionsSchema = Schema.Struct({
  ok: Schema.Boolean,
  transactions: Schema.Array(TransactionSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      ok: true,
      transactions: [
        {
          amount: '10',
          block_number: '6432816',
          contract_address: '0x9E2B71e87d9304c4773674584EB9D0c838643568',
          from: '0x8dF9654c7D81c850FDd35D93292B2fC60e666bF0',
          gas: '90000',
          gas_price: '9',
          to: '0xbee9422f1b65687d0cb923bbd1fc5ccb9307e861',
          token_decimals: '18',
          token_name: 'Shopiblock',
          token_supply: '1000000000',
          token_symbol: 'SHB',
          txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b',
          type: 'ERC20',
        },
      ],
    },
  ],
})

export type GetTransactions = Schema.Schema.Type<typeof GetTransactionsSchema>

export const GetTransactionsRequestSchema = Schema.Struct({ txid: Schema.String }).annotate({
  jsonSchemaExamples: [
    { txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b' },
  ],
})

export type GetTransactionsRequest = Schema.Schema.Type<typeof GetTransactionsRequestSchema>

export const ImportAddressSchema = Schema.Struct({
  ethaddress: Schema.String,
  filename: Schema.String,
  ok: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      ok: true,
    },
  ],
})

export type ImportAddress = Schema.Schema.Type<typeof ImportAddressSchema>

export const ImportAddressRequestSchema = Schema.Struct({
  content: ContentSchema,
  filename: Schema.String,
  password: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      content: {
        address: '71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        crypto: {
          cipher: 'aes-128-ctr',
          cipherparams: { iv: '76e6f2497b9f2a8e024fc752a5418a6d' },
          ciphertext: '9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f',
          kdf: 'scrypt',
          kdfparams: {
            dklen: 32,
            n: 131072,
            p: 1,
            r: 8,
            salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
          },
          mac: 'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9',
        },
        id: '85b790ff-408e-42b8-b123-bec9523964dc',
        version: 3,
      },
      filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      password: 'padN39QkRA2hJ',
    },
  ],
})

export type ImportAddressRequest = Schema.Schema.Type<typeof ImportAddressRequestSchema>

export const ListAddressesSchema = Schema.Struct({
  addresses: Schema.Array(AddressSchema),
  ok: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    { addresses: [{ ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }], ok: true },
  ],
})

export type ListAddresses = Schema.Schema.Type<typeof ListAddressesSchema>

export const ListFailedIPNsSchema = Schema.Struct({
  failed_ipns: Schema.Array(FailedIpnSchema),
  ok: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      failed_ipns: [
        {
          action: 'deposit',
          amount: '496588.7771277759',
          contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
          ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
          id: '17766',
          timestamp: '2020-09-19 14:33:01',
          url: 'https://yoururl.com/ipnreceiver.php',
        },
      ],
      ok: true,
    },
  ],
})

export type ListFailedIPNs = Schema.Schema.Type<typeof ListFailedIPNsSchema>

export const ListSubscribedAddressesSchema = Schema.Struct({
  ipns: Schema.Array(IpnSchema),
  ok: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      ipns: [
        {
          contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
          ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
          url: 'https://yoururl.com/ipnreceiver.php',
        },
      ],
      ok: true,
    },
  ],
})

export type ListSubscribedAddresses = Schema.Schema.Type<typeof ListSubscribedAddressesSchema>

export const NewAddressSchema = Schema.Struct({
  ethereumaddress: Schema.String,
  ok: Schema.Boolean,
  password: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
      ok: true,
      password: 'padN39QkRA2hJ',
    },
  ],
})

export type NewAddress = Schema.Schema.Type<typeof NewAddressSchema>

export const NewAddressRequestSchema = Schema.Struct({ password: Schema.String }).annotate({
  jsonSchemaExamples: [{ password: 'padN39QkRA2hJ' }],
})

export type NewAddressRequest = Schema.Schema.Type<typeof NewAddressRequestSchema>

export const ResendFailedIPNSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
  ok: Schema.Boolean,
}).annotate({ jsonSchemaExamples: [{ id: 17766, ok: true }] })

export type ResendFailedIPN = Schema.Schema.Type<typeof ResendFailedIPNSchema>

export const ResendFailedIPNRequestSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt32()),
}).annotate({ jsonSchemaExamples: [{ id: 17766 }] })

export type ResendFailedIPNRequest = Schema.Schema.Type<typeof ResendFailedIPNRequestSchema>

export const SendEthereumSchema = Schema.Struct({
  amount: Schema.String,
  from: Schema.String,
  ok: Schema.Boolean,
  to: Schema.String,
  txid: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      amount: '0.010000000000000000',
      from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      ok: true,
      to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
    },
  ],
})

export type SendEthereum = Schema.Schema.Type<typeof SendEthereumSchema>

export const SendEthereumRequestSchema = Schema.Struct({
  amount: Schema.Number,
  from: Schema.String,
  password: Schema.String,
  to: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 0.01,
      from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      password: 'padN39QkRA2hJ',
      to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
    },
  ],
})

export type SendEthereumRequest = Schema.Schema.Type<typeof SendEthereumRequestSchema>

export const SendTokenSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt32()),
  contractaddress: Schema.String,
  from: Schema.String,
  identifier: Schema.String,
  ok: Schema.Boolean,
  to: Schema.String,
  txid: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 5,
      contractaddress: '0xdac17f958d2ee523a2206206994597c13d831ec7',
      from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      identifier: 'CN562',
      ok: true,
      to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
    },
  ],
})

export type SendToken = Schema.Schema.Type<typeof SendTokenSchema>

export const SendTokenRequestSchema = Schema.Struct({
  amount: Schema.Number.check(Schema.isInt32()),
  contractaddress: Schema.String,
  from: Schema.String,
  identifier: Schema.String,
  password: Schema.String,
  to: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      amount: 5,
      contractaddress: '0xdac17f958d2ee523a2206206994597c13d831ec7',
      from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
      identifier: 'CN562',
      password: 'padN39QkRA2hJ',
      to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
    },
  ],
})

export type SendTokenRequest = Schema.Schema.Type<typeof SendTokenRequestSchema>

export const SubscribeAddressSchema = Schema.Struct({
  contractaddress: Schema.String,
  ethereumaddress: Schema.String,
  ok: Schema.Boolean,
  url: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      ok: true,
      url: 'https://yoururl.com/ipnreceiver.php',
    },
  ],
})

export type SubscribeAddress = Schema.Schema.Type<typeof SubscribeAddressSchema>

export const SubscribeAddressRequestSchema = Schema.Struct({
  contractaddress: Schema.String,
  ethereumaddress: Schema.String,
  url: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      url: 'https://yoururl.com/ipnreceiver.php',
    },
  ],
})

export type SubscribeAddressRequest = Schema.Schema.Type<typeof SubscribeAddressRequestSchema>

export const UnsubscribeAddressSchema = Schema.Struct({
  contractaddress: Schema.String,
  deleted: Schema.Boolean,
  ethereumaddress: Schema.String,
  ok: Schema.Boolean,
  url: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      deleted: true,
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      ok: true,
      url: 'https://yoururl.com/ipnreceiver.php',
    },
  ],
})

export type UnsubscribeAddress = Schema.Schema.Type<typeof UnsubscribeAddressSchema>

export const UnsubscribeAddressRequestSchema = Schema.Struct({
  contractaddress: Schema.String,
  ethereumaddress: Schema.String,
  url: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    {
      contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
      ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
      url: 'https://yoururl.com/ipnreceiver.php',
    },
  ],
})

export type UnsubscribeAddressRequest = Schema.Schema.Type<typeof UnsubscribeAddressRequestSchema>

export const postClearAddressHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ClearAddressRequestSchema),
  response: Schema.toStandardSchemaV1(ClearAddressSchema),
})

export const postDeleteAddressHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(DeleteAddressRequestSchema),
  response: Schema.toStandardSchemaV1(DeleteAddressSchema),
})

export const postExportAddressHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ExportAddressRequestSchema),
  response: Schema.toStandardSchemaV1(ExportAddressSchema),
})

export const postGetBlockHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetBlockRequestSchema),
  response: Schema.toStandardSchemaV1(GetBlockSchema),
})

export const postGetEthereumBalanceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetEthereumBalanceRequestSchema),
  response: Schema.toStandardSchemaV1(GetEthereumBalanceSchema),
})

export const postGetExchangeRateHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetExchangeRateRequestSchema),
  response: Schema.toStandardSchemaV1(GetExchangeRateSchema),
})

export const postGetGasPriceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetGasPriceSchema),
})

export const postGetLastBlockNumberHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetLastBlockNumberSchema),
})

export const postGetTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetTokenRequestSchema),
  response: Schema.toStandardSchemaV1(GetTokenSchema),
})

export const postGetTokenBalanceHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetTokenBalanceRequestSchema),
  response: Schema.toStandardSchemaV1(GetTokenBalanceSchema),
})

export const postGetTransactionsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(GetTransactionsRequestSchema),
  response: Schema.toStandardSchemaV1(GetTransactionsSchema),
})

export const postImportAddressHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ImportAddressRequestSchema),
  response: Schema.toStandardSchemaV1(ImportAddressSchema),
})

export const postListAddressesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAddressesSchema),
})

export const postListFailedIPNsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListFailedIPNsSchema),
})

export const postListSubscribedAddressesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'content-type': Schema.String.annotate({ jsonSchemaExamples: ['application/json'] }),
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListSubscribedAddressesSchema),
})

export const postNewAddressHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(NewAddressRequestSchema),
  response: Schema.toStandardSchemaV1(NewAddressSchema),
})

export const postResendFailedIPNHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(ResendFailedIPNRequestSchema),
  response: Schema.toStandardSchemaV1(ResendFailedIPNSchema),
})

export const postSendEthereumHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SendEthereumRequestSchema),
  response: Schema.toStandardSchemaV1(SendEthereumSchema),
})

export const postSendTokenHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SendTokenRequestSchema),
  response: Schema.toStandardSchemaV1(SendTokenSchema),
})

export const postSubscribeAddressHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(SubscribeAddressRequestSchema),
  response: Schema.toStandardSchemaV1(SubscribeAddressSchema),
})

export const postUnsubscribeAddressHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      authorization: Schema.String.annotate({
        jsonSchemaExamples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'],
      }),
    }),
  ),
  json: Schema.toStandardSchemaV1(UnsubscribeAddressRequestSchema),
  response: Schema.toStandardSchemaV1(UnsubscribeAddressSchema),
})
