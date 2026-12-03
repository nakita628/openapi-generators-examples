import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AddressSchema = v.pipe(
  v.object({ ethereumaddress: v.string() }),
  v.metadata({ examples: [{ ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }] }),
)

export type Address = v.InferOutput<typeof AddressSchema>

export const CipherparamsSchema = v.pipe(
  v.object({ iv: v.string() }),
  v.metadata({ examples: [{ iv: '76e6f2497b9f2a8e024fc752a5418a6d' }] }),
)

export type Cipherparams = v.InferOutput<typeof CipherparamsSchema>

export const KdfparamsSchema = v.pipe(
  v.object({
    dklen: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    n: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    p: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    r: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    salt: v.string(),
  }),
  v.metadata({
    examples: [
      {
        dklen: 32,
        n: 131072,
        p: 1,
        r: 8,
        salt: 'd11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4',
      },
    ],
  }),
)

export type Kdfparams = v.InferOutput<typeof KdfparamsSchema>

export const CryptoSchema = v.pipe(
  v.object({
    cipher: v.string(),
    cipherparams: CipherparamsSchema,
    ciphertext: v.string(),
    kdf: v.string(),
    kdfparams: KdfparamsSchema,
    mac: v.string(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type Crypto = v.InferOutput<typeof CryptoSchema>

export const ContentSchema = v.pipe(
  v.object({
    address: v.string(),
    crypto: CryptoSchema,
    id: v.string(),
    version: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type Content = v.InferOutput<typeof ContentSchema>

export const FailedIpnSchema = v.pipe(
  v.object({
    action: v.string(),
    amount: v.string(),
    contractaddress: v.string(),
    ethereumaddress: v.string(),
    id: v.string(),
    timestamp: v.string(),
    url: v.string(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type FailedIpn = v.InferOutput<typeof FailedIpnSchema>

export const IpnSchema = v.pipe(
  v.object({ contractaddress: v.string(), ethereumaddress: v.string(), url: v.string() }),
  v.metadata({
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  }),
)

export type Ipn = v.InferOutput<typeof IpnSchema>

export const TransactionSchema = v.pipe(
  v.object({
    amount: v.string(),
    block_number: v.string(),
    contract_address: v.string(),
    from: v.string(),
    gas: v.string(),
    gas_price: v.string(),
    to: v.string(),
    token_decimals: v.string(),
    token_name: v.string(),
    token_supply: v.string(),
    token_symbol: v.string(),
    txid: v.string(),
    type: v.string(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type Transaction = v.InferOutput<typeof TransactionSchema>

export const ClearAddressSchema = v.pipe(
  v.object({
    amount: v.number(),
    ethereumaddress: v.string(),
    gas: v.number(),
    newaddress: v.string(),
    ok: v.boolean(),
    total: v.string(),
    txid: v.string(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type ClearAddress = v.InferOutput<typeof ClearAddressSchema>

export const ClearAddressRequestSchema = v.pipe(
  v.object({ ethereumaddress: v.string(), newaddress: v.string(), password: v.string() }),
  v.metadata({
    examples: [
      {
        ethereumaddress: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        newaddress: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
        password: 'padN39QkRA2hJ',
      },
    ],
  }),
)

export type ClearAddressRequest = v.InferOutput<typeof ClearAddressRequestSchema>

export const DeleteAddressSchema = v.pipe(
  v.object({ deleted: v.boolean(), ethereumaddress: v.string(), ok: v.boolean() }),
  v.metadata({
    examples: [
      { deleted: true, ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4', ok: true },
    ],
  }),
)

export type DeleteAddress = v.InferOutput<typeof DeleteAddressSchema>

export const DeleteAddressRequestSchema = v.pipe(
  v.object({ ethereumaddress: v.string(), password: v.string() }),
  v.metadata({
    examples: [
      { ethereumaddress: '0x71892689ed0d79d88ab6ea3783b571b8ece9bee3', password: 'padN39QkRA2hJ' },
    ],
  }),
)

export type DeleteAddressRequest = v.InferOutput<typeof DeleteAddressRequestSchema>

export const ExportAddressSchema = v.pipe(
  v.object({ content: v.string(), filename: v.string(), ok: v.boolean() }),
  v.metadata({
    examples: [
      {
        content:
          "{'version':3,'id':'85b790ff-408e-42b8-b123-bec9523964dc','address':'71892889ed4d79d88ab6ea3783b571b8ece9bef4','crypto':{'ciphertext':'9d74262517b984f9b0560b8f23b5e3340f7be0f56b70cd91ff445dcaf5b1968f','cipherparams':{'iv':'76e6f2497b9f2a8e024fc752a5418a6d'},'cipher':'aes-128-ctr','kdf':'scrypt','kdfparams':{'dklen':32,'salt':'d11d996a7cc4bfad730d4c9b9057eff2c0fb3940b5bfc59db62ae218c14a54f4','n':131072,'r':8,'p':1},'mac':'dcc342bbbbb8eea97c89b47bafc23de568fc1a48e0bd21ae8d776a95c4704ac9'}}",
        filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        ok: true,
      },
    ],
  }),
)

export type ExportAddress = v.InferOutput<typeof ExportAddressSchema>

export const ExportAddressRequestSchema = v.pipe(
  v.object({ ethaddress: v.string(), password: v.string() }),
  v.metadata({
    examples: [
      { ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4', password: 'padN39QkRA2hJ' },
    ],
  }),
)

export type ExportAddressRequest = v.InferOutput<typeof ExportAddressRequestSchema>

export const GetBlockSchema = v.pipe(
  v.object({
    block_number: v.string(),
    difficulty: v.string(),
    gas_limit: v.string(),
    gas_used: v.string(),
    hash: v.string(),
    miner: v.string(),
    ok: v.boolean(),
    parent_hash: v.string(),
    size_in_bytes: v.string(),
    time_stamp: v.string(),
    transactions_count: v.string(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type GetBlock = v.InferOutput<typeof GetBlockSchema>

export const GetBlockRequestSchema = v.pipe(
  v.object({ block: v.string() }),
  v.metadata({ examples: [{ block: '5000000' }] }),
)

export type GetBlockRequest = v.InferOutput<typeof GetBlockRequestSchema>

export const GetEthereumBalanceSchema = v.pipe(
  v.object({ balance: v.number(), ethereumaddress: v.string(), ok: v.boolean() }),
  v.metadata({
    examples: [
      {
        balance: 0.009956019840987648,
        ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
        ok: true,
      },
    ],
  }),
)

export type GetEthereumBalance = v.InferOutput<typeof GetEthereumBalanceSchema>

export const GetEthereumBalanceRequestSchema = v.pipe(
  v.object({ ethereumaddress: v.string() }),
  v.metadata({ examples: [{ ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce' }] }),
)

export type GetEthereumBalanceRequest = v.InferOutput<typeof GetEthereumBalanceRequestSchema>

export const GetExchangeRateSchema = v.pipe(
  v.object({ currency: v.string(), ok: v.boolean(), rate: v.number() }),
  v.metadata({ examples: [{ currency: 'eur', ok: true, rate: 321.2 }] }),
)

export type GetExchangeRate = v.InferOutput<typeof GetExchangeRateSchema>

export const GetExchangeRateRequestSchema = v.pipe(
  v.object({ currency: v.string() }),
  v.metadata({ examples: [{ currency: 'eur' }] }),
)

export type GetExchangeRateRequest = v.InferOutput<typeof GetExchangeRateRequestSchema>

export const GetGasPriceSchema = v.pipe(
  v.object({
    gasprice: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ok: v.boolean(),
  }),
  v.metadata({ examples: [{ gasprice: 70, ok: true }] }),
)

export type GetGasPrice = v.InferOutput<typeof GetGasPriceSchema>

export const GetLastBlockNumberSchema = v.pipe(
  v.object({
    blocknumber: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ok: v.boolean(),
  }),
  v.metadata({ examples: [{ blocknumber: 10892021, ok: true }] }),
)

export type GetLastBlockNumber = v.InferOutput<typeof GetLastBlockNumberSchema>

export const GetTokenSchema = v.pipe(
  v.object({
    contractaddress: v.string(),
    decimals: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.string(),
    ok: v.boolean(),
    supply: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    symbol: v.string(),
  }),
  v.metadata({
    examples: [
      {
        contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
        decimals: 2,
        name: 'Bitfranken',
        ok: true,
        supply: 76507131570,
        symbol: 'BIFRA',
      },
    ],
  }),
)

export type GetToken = v.InferOutput<typeof GetTokenSchema>

export const GetTokenBalanceSchema = v.pipe(
  v.object({
    balance: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    contractaddress: v.string(),
    ethereumaddress: v.string(),
    ok: v.boolean(),
  }),
  v.metadata({
    examples: [
      {
        balance: 9980,
        contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
        ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
        ok: true,
      },
    ],
  }),
)

export type GetTokenBalance = v.InferOutput<typeof GetTokenBalanceSchema>

export const GetTokenBalanceRequestSchema = v.pipe(
  v.object({ contractaddress: v.string(), ethereumaddress: v.string() }),
  v.metadata({
    examples: [
      {
        contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915',
        ethereumaddress: '0xa1f36016221d48ce7f15cde7b826a4fbe09bacce',
      },
    ],
  }),
)

export type GetTokenBalanceRequest = v.InferOutput<typeof GetTokenBalanceRequestSchema>

export const GetTokenRequestSchema = v.pipe(
  v.object({ contractaddress: v.string() }),
  v.metadata({ examples: [{ contractaddress: '0x5b86a33f0c232fe909eb4602a9d039072869d915' }] }),
)

export type GetTokenRequest = v.InferOutput<typeof GetTokenRequestSchema>

export const GetTransactionsSchema = v.pipe(
  v.object({ ok: v.boolean(), transactions: v.array(TransactionSchema) }),
  v.metadata({
    examples: [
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
  }),
)

export type GetTransactions = v.InferOutput<typeof GetTransactionsSchema>

export const GetTransactionsRequestSchema = v.pipe(
  v.object({ txid: v.string() }),
  v.metadata({
    examples: [{ txid: '0x8ab5543bc103bdd908681da501d03c2c495afd7fde5ed104935ba97b1550d65b' }],
  }),
)

export type GetTransactionsRequest = v.InferOutput<typeof GetTransactionsRequestSchema>

export const ImportAddressSchema = v.pipe(
  v.object({ ethaddress: v.string(), filename: v.string(), ok: v.boolean() }),
  v.metadata({
    examples: [
      {
        ethaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        filename: 'UTC--2020-09-19T10-42-26.196Z--71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        ok: true,
      },
    ],
  }),
)

export type ImportAddress = v.InferOutput<typeof ImportAddressSchema>

export const ImportAddressRequestSchema = v.pipe(
  v.object({ content: ContentSchema, filename: v.string(), password: v.string() }),
  v.metadata({
    examples: [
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
  }),
)

export type ImportAddressRequest = v.InferOutput<typeof ImportAddressRequestSchema>

export const ListAddressesSchema = v.pipe(
  v.object({ addresses: v.array(AddressSchema), ok: v.boolean() }),
  v.metadata({
    examples: [
      { addresses: [{ ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4' }], ok: true },
    ],
  }),
)

export type ListAddresses = v.InferOutput<typeof ListAddressesSchema>

export const ListFailedIPNsSchema = v.pipe(
  v.object({ failed_ipns: v.array(FailedIpnSchema), ok: v.boolean() }),
  v.metadata({
    examples: [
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
  }),
)

export type ListFailedIPNs = v.InferOutput<typeof ListFailedIPNsSchema>

export const ListSubscribedAddressesSchema = v.pipe(
  v.object({ ipns: v.array(IpnSchema), ok: v.boolean() }),
  v.metadata({
    examples: [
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
  }),
)

export type ListSubscribedAddresses = v.InferOutput<typeof ListSubscribedAddressesSchema>

export const NewAddressSchema = v.pipe(
  v.object({ ethereumaddress: v.string(), ok: v.boolean(), password: v.string() }),
  v.metadata({
    examples: [
      {
        ethereumaddress: '0x71892889ed4d79d88ab6ea3783b571b8ece9bef4',
        ok: true,
        password: 'padN39QkRA2hJ',
      },
    ],
  }),
)

export type NewAddress = v.InferOutput<typeof NewAddressSchema>

export const NewAddressRequestSchema = v.pipe(
  v.object({ password: v.string() }),
  v.metadata({ examples: [{ password: 'padN39QkRA2hJ' }] }),
)

export type NewAddressRequest = v.InferOutput<typeof NewAddressRequestSchema>

export const ResendFailedIPNSchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ok: v.boolean(),
  }),
  v.metadata({ examples: [{ id: 17766, ok: true }] }),
)

export type ResendFailedIPN = v.InferOutput<typeof ResendFailedIPNSchema>

export const ResendFailedIPNRequestSchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
  v.metadata({ examples: [{ id: 17766 }] }),
)

export type ResendFailedIPNRequest = v.InferOutput<typeof ResendFailedIPNRequestSchema>

export const SendEthereumSchema = v.pipe(
  v.object({
    amount: v.string(),
    from: v.string(),
    ok: v.boolean(),
    to: v.string(),
    txid: v.string(),
  }),
  v.metadata({
    examples: [
      {
        amount: '0.010000000000000000',
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        ok: true,
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
        txid: '0xcff06775098019d18f7bab6a350c18e86f89399db63cbce5269104e6c9a79499',
      },
    ],
  }),
)

export type SendEthereum = v.InferOutput<typeof SendEthereumSchema>

export const SendEthereumRequestSchema = v.pipe(
  v.object({ amount: v.number(), from: v.string(), password: v.string(), to: v.string() }),
  v.metadata({
    examples: [
      {
        amount: 0.01,
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        password: 'padN39QkRA2hJ',
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      },
    ],
  }),
)

export type SendEthereumRequest = v.InferOutput<typeof SendEthereumRequestSchema>

export const SendTokenSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    contractaddress: v.string(),
    from: v.string(),
    identifier: v.string(),
    ok: v.boolean(),
    to: v.string(),
    txid: v.string(),
  }),
  v.metadata({
    examples: [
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
  }),
)

export type SendToken = v.InferOutput<typeof SendTokenSchema>

export const SendTokenRequestSchema = v.pipe(
  v.object({
    amount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    contractaddress: v.string(),
    from: v.string(),
    identifier: v.string(),
    password: v.string(),
    to: v.string(),
  }),
  v.metadata({
    examples: [
      {
        amount: 5,
        contractaddress: '0xdac17f958d2ee523a2206206994597c13d831ec7',
        from: '0x3a32c4c31fe8d2a89976af5d284a94a040b44aa8',
        identifier: 'CN562',
        password: 'padN39QkRA2hJ',
        to: '0xef4943d727e34280a2efa0b3352dfd61f508ee48',
      },
    ],
  }),
)

export type SendTokenRequest = v.InferOutput<typeof SendTokenRequestSchema>

export const SubscribeAddressSchema = v.pipe(
  v.object({
    contractaddress: v.string(),
    ethereumaddress: v.string(),
    ok: v.boolean(),
    url: v.string(),
  }),
  v.metadata({
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        ok: true,
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  }),
)

export type SubscribeAddress = v.InferOutput<typeof SubscribeAddressSchema>

export const SubscribeAddressRequestSchema = v.pipe(
  v.object({ contractaddress: v.string(), ethereumaddress: v.string(), url: v.string() }),
  v.metadata({
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  }),
)

export type SubscribeAddressRequest = v.InferOutput<typeof SubscribeAddressRequestSchema>

export const UnsubscribeAddressSchema = v.pipe(
  v.object({
    contractaddress: v.string(),
    deleted: v.boolean(),
    ethereumaddress: v.string(),
    ok: v.boolean(),
    url: v.string(),
  }),
  v.metadata({
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        deleted: true,
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        ok: true,
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  }),
)

export type UnsubscribeAddress = v.InferOutput<typeof UnsubscribeAddressSchema>

export const UnsubscribeAddressRequestSchema = v.pipe(
  v.object({ contractaddress: v.string(), ethereumaddress: v.string(), url: v.string() }),
  v.metadata({
    examples: [
      {
        contractaddress: '0x514910771af9ca656af840dff83e8264ecf986ca',
        ethereumaddress: '0xa2107fa5b38d9bbd2c461d6edf11b11a50f6b974',
        url: 'https://yoururl.com/ipnreceiver.php',
      },
    ],
  }),
)

export type UnsubscribeAddressRequest = v.InferOutput<typeof UnsubscribeAddressRequestSchema>

export const postClearAddressHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: ClearAddressRequestSchema,
  response: ClearAddressSchema,
})

export const postDeleteAddressHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: DeleteAddressRequestSchema,
  response: DeleteAddressSchema,
})

export const postExportAddressHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: ExportAddressRequestSchema,
  response: ExportAddressSchema,
})

export const postGetBlockHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: GetBlockRequestSchema,
  response: GetBlockSchema,
})

export const postGetEthereumBalanceHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: GetEthereumBalanceRequestSchema,
  response: GetEthereumBalanceSchema,
})

export const postGetExchangeRateHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: GetExchangeRateRequestSchema,
  response: GetExchangeRateSchema,
})

export const postGetGasPriceHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  response: GetGasPriceSchema,
})

export const postGetLastBlockNumberHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  response: GetLastBlockNumberSchema,
})

export const postGetTokenHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: GetTokenRequestSchema,
  response: GetTokenSchema,
})

export const postGetTokenBalanceHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: GetTokenBalanceRequestSchema,
  response: GetTokenBalanceSchema,
})

export const postGetTransactionsHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: GetTransactionsRequestSchema,
  response: GetTransactionsSchema,
})

export const postImportAddressHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: ImportAddressRequestSchema,
  response: ImportAddressSchema,
})

export const postListAddressesHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  response: ListAddressesSchema,
})

export const postListFailedIPNsHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  response: ListFailedIPNsSchema,
})

export const postListSubscribedAddressesHandler = defineHandler({
  header: v.object({
    'content-type': v.pipe(v.string(), v.metadata({ examples: ['application/json'] })),
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  response: ListSubscribedAddressesSchema,
})

export const postNewAddressHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: NewAddressRequestSchema,
  response: NewAddressSchema,
})

export const postResendFailedIPNHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: ResendFailedIPNRequestSchema,
  response: ResendFailedIPNSchema,
})

export const postSendEthereumHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: SendEthereumRequestSchema,
  response: SendEthereumSchema,
})

export const postSendTokenHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: SendTokenRequestSchema,
  response: SendTokenSchema,
})

export const postSubscribeAddressHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: SubscribeAddressRequestSchema,
  response: SubscribeAddressSchema,
})

export const postUnsubscribeAddressHandler = defineHandler({
  header: v.object({
    authorization: v.pipe(
      v.string(),
      v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    ),
  }),
  json: UnsubscribeAddressRequestSchema,
  response: UnsubscribeAddressSchema,
})
